import { unref, withCtx, openBlock, createBlock, createCommentVNode, createVNode, createTextVNode, useSSRContext } from "vue";
import { ssrRenderComponent } from "vue/server-renderer";
import { S as StaffLayout } from "./StaffLayout-C006Nf88.js";
import { _ as _sfc_main$2 } from "./BusinessBalance-BsRy0kk1.js";
import { _ as _sfc_main$1 } from "./Notif-Zffab37M.js";
import { Head } from "@inertiajs/vue3";
import "../app2.js";
import "axios";
import "vue-toastification";
import "./ModalConfirmation-C-BCrKa5.js";
import "./_plugin-vue_export-helper-1tPrXgE0.js";
const _sfc_main = {
  __name: "FoodBalance",
  __ssrInlineRender: true,
  props: { balance: Object, total_income: Number, total_expense: Number, income: Array, expense: Array, default_tab: [Number, String], filter: Object, notif: Object },
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<!--[-->`);
      _push(ssrRenderComponent(unref(Head), { title: "Saldo Stand Makanan" }, null, _parent));
      _push(ssrRenderComponent(StaffLayout, null, {
        header: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`Saldo Stand Makanan`);
          } else {
            return [
              createTextVNode("Saldo Stand Makanan")
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            if (__props.notif) {
              _push2(ssrRenderComponent(_sfc_main$1, { notif: __props.notif }, null, _parent2, _scopeId));
            } else {
              _push2(`<!---->`);
            }
            _push2(ssrRenderComponent(_sfc_main$2, {
              title: "Saldo Stand Makanan",
              subtitle: "Ringkasan pemasukan dan pengeluaran seluruh stand makanan.",
              balance: __props.balance,
              "total-income": __props.total_income,
              "total-expense": __props.total_expense,
              income: __props.income,
              expense: __props.expense,
              "default-tab": __props.default_tab,
              filter: __props.filter,
              "income-filter-route": _ctx.route("food.balance.filter.cash_in"),
              "expense-filter-route": _ctx.route("food.balance.filter.cash_out"),
              "withdraw-route": _ctx.route("food.balance.withdraw")
            }, null, _parent2, _scopeId));
          } else {
            return [
              __props.notif ? (openBlock(), createBlock(_sfc_main$1, {
                key: 0,
                notif: __props.notif
              }, null, 8, ["notif"])) : createCommentVNode("", true),
              createVNode(_sfc_main$2, {
                title: "Saldo Stand Makanan",
                subtitle: "Ringkasan pemasukan dan pengeluaran seluruh stand makanan.",
                balance: __props.balance,
                "total-income": __props.total_income,
                "total-expense": __props.total_expense,
                income: __props.income,
                expense: __props.expense,
                "default-tab": __props.default_tab,
                filter: __props.filter,
                "income-filter-route": _ctx.route("food.balance.filter.cash_in"),
                "expense-filter-route": _ctx.route("food.balance.filter.cash_out"),
                "withdraw-route": _ctx.route("food.balance.withdraw")
              }, null, 8, ["balance", "total-income", "total-expense", "income", "expense", "default-tab", "filter", "income-filter-route", "expense-filter-route", "withdraw-route"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<!--]-->`);
    };
  }
};
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("resources/js/Pages/Staff/Business/FoodBalance.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export {
  _sfc_main as default
};
//# sourceMappingURL=FoodBalance-RlxqD-yp.js.map
