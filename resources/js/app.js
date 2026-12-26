import "./bootstrap";
import "../css/app.css";
import "vue-toastification/dist/index.css";
import { createApp, h } from "vue";
import { createInertiaApp } from "@inertiajs/vue3";
import { resolvePageComponent } from "laravel-vite-plugin/inertia-helpers";
import Toast from "vue-toastification";
import imageHelperPlugin from "./plugins/imageHelper";
import { initUiRuntime } from "./utils/uiRuntime";

const appName = import.meta.env.VITE_APP_NAME || "SEEO";

initUiRuntime();

createInertiaApp({
    title: (title) => (title ? `${title} - ${appName}` : appName),
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.vue`,
            import.meta.glob("./Pages/**/*.vue")
        ),
    setup({ el, App, props, plugin }) {
        const app = createApp({ render: () => h(App, props) })
            .use(plugin)
            .use(Toast)
            .use(imageHelperPlugin);

        app.config.globalProperties.route = window.route;
        app.provide("route", window.route);

        return app.mount(el);
    },
    progress: {
        delay: 100,
        color: "#004182",
        includeCSS: true,
        showSpinner: true,
    },
});
