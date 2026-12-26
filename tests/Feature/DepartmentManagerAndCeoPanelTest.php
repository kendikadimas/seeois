<?php

use App\Models\Department;
use App\Models\GovernanceYear;
use App\Models\Role;
use App\Models\User;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

beforeEach(function () {
    GovernanceYear::query()->update(['is_active' => false]);
    $this->year = GovernanceYear::updateOrCreate(
        ['year' => 2030],
        ['is_active' => true]
    );
});

function makeTestStaff(GovernanceYear $year, array $attributes = []): User
{
    return User::create(array_merge([
        'name' => fake()->name(),
        'email' => fake()->unique()->safeEmail(),
        'password' => Hash::make('password'),
        'roles_id' => 4,
        'year_id' => $year->id,
    ], $attributes));
}

function makeTestCeo(GovernanceYear $year, array $attributes = []): User
{
    return makeTestStaff($year, array_merge(['roles_id' => 1], $attributes));
}

function ensureCoCeoRoleExists(): void
{
    if (! Role::find(7)) {
        DB::table('roles')->insert(['id' => 7, 'name' => 'Co-CEO']);
    }
}

// ─────────────────────────────────────────────────────────
// BUG 1: Department manager cannot be changed
// ─────────────────────────────────────────────────────────

test('ceo can change department manager', function () {
    $ceo = makeTestCeo($this->year);
    $oldManager = makeTestStaff($this->year);
    $newManager = makeTestStaff($this->year);

    $department = Department::create([
        'name' => 'Test Dept',
        'manager_id' => $oldManager->id,
        'year_id' => $this->year->id,
    ]);
    $oldManager->update(['department_id' => $department->id]);

    $response = $this->actingAs($ceo)
        ->post("/seeo/staff/department/update/{$department->id}", [
            'name' => 'Test Dept',
            'manager_id' => $newManager->id,
        ]);

    $response->assertRedirect();
    $response->assertSessionHas('notif.type', 'info');

    $department->refresh();
    expect($department->manager_id)->toBe($newManager->id)
        ->and($newManager->fresh()->department_id)->toBe($department->id)
        ->and($oldManager->fresh()->department_id)->toBeNull();
});

test('update survives when old manager record is missing', function () {
    $ceo = makeTestCeo($this->year);
    $newManager = makeTestStaff($this->year);

    $department = Department::create([
        'name' => 'Orphan Dept',
        'manager_id' => 999999,
        'year_id' => $this->year->id,
    ]);

    $response = $this->actingAs($ceo)
        ->post("/seeo/staff/department/update/{$department->id}", [
            'name' => 'Orphan Dept',
            'manager_id' => $newManager->id,
        ]);

    $response->assertRedirect();
    expect($department->fresh()->manager_id)->toBe($newManager->id);
});

test('update handles integer vs string manager id', function () {
    $ceo = makeTestCeo($this->year);
    $oldManager = makeTestStaff($this->year);
    $newManager = makeTestStaff($this->year);

    $department = Department::create([
        'name' => 'Type Dept',
        'manager_id' => (string) $oldManager->id,
        'year_id' => $this->year->id,
    ]);

    $response = $this->actingAs($ceo)
        ->post("/seeo/staff/department/update/{$department->id}", [
            'name' => 'Type Dept',
            'manager_id' => (string) $newManager->id,
        ]);

    $response->assertRedirect();
    expect((int) $department->fresh()->manager_id)->toBe($newManager->id)
        ->and($oldManager->fresh()->department_id)->toBeNull();
});

// ─────────────────────────────────────────────────────────
// BUG 2: No Co-CEO option in CEO panel staff management
// ─────────────────────────────────────────────────────────

test('ceo panel shows co ceo role option', function () {
    ensureCoCeoRoleExists();
    $ceo = makeTestCeo($this->year);

    $response = $this->actingAs($ceo)->get('/seeo/staff/ceo/panel');

    $response->assertOk();
    $page = $response->inertiaPage();
    $roles = collect($page['props']['roles'] ?? []);

    expect($roles->contains(fn ($r) => str_contains($r['name'] ?? '', 'Co-CEO')))->toBeTrue();
});

test('ceo can assign co ceo role', function () {
    ensureCoCeoRoleExists();
    $ceo = makeTestCeo($this->year);
    $staff = makeTestStaff($this->year);

    $response = $this->actingAs($ceo)
        ->post("/seeo/staff/ceo/user/{$staff->id}/role", ['roles_id' => 7]);

    $response->assertRedirect();
    expect($staff->fresh()->roles_id)->toBe(7)
        ->and($staff->fresh()->isCoCeo())->toBeTrue();
});

test('ceo can recruit nonstaff directly as co ceo', function () {
    ensureCoCeoRoleExists();
    $ceo = makeTestCeo($this->year);
    $candidate = User::create([
        'name' => fake()->name(),
        'email' => fake()->unique()->safeEmail(),
        'password' => Hash::make('password'),
        'roles_id' => null,
        'year_id' => null,
    ]);

    $response = $this->actingAs($ceo)
        ->post("/seeo/staff/ceo/user/{$candidate->id}/promote", ['roles_id' => 7]);

    $response->assertRedirect();
    expect($candidate->fresh()->roles_id)->toBe(7)
        ->and($candidate->fresh()->year_id)->toBe($this->year->id);
});

test('recruit defaults to staff role without roles id', function () {
    ensureCoCeoRoleExists();
    $ceo = makeTestCeo($this->year);
    $candidate = User::create([
        'name' => fake()->name(),
        'email' => fake()->unique()->safeEmail(),
        'password' => Hash::make('password'),
        'roles_id' => null,
        'year_id' => null,
    ]);

    $response = $this->actingAs($ceo)
        ->post("/seeo/staff/ceo/user/{$candidate->id}/promote", []);

    $response->assertRedirect();
    expect($candidate->fresh()->roles_id)->toBe(4);
});
