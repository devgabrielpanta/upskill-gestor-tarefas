export class AppProvider extends HTMLElement {
    constructor() {
        super(...arguments);
        this.route = "transactions";
        this.theme = "light";
        this.subscribers = new Set();
    }
    connectedCallback() {
        this.route = "transactions";
        this.theme = "light";
    }
    setRoute(route) {
        this.route = route;
        this.dispatchRouteChange();
    }
    setTheme(theme) {
        this.theme = theme;
        this.dispatchThemeChange(theme);
    }
    subscribe(component) {
        this.subscribers.add(component);
        component.onRouteChange?.(this.route);
    }
    unsubscribe(component) {
        this.subscribers.delete(component);
    }
    dispatchRouteChange() {
        this.subscribers.forEach((component) => {
            component.onRouteChange?.(this.route);
        });
    }
    dispatchThemeChange(theme) {
        this.subscribers.forEach((component) => {
            component.onThemeChange?.(theme);
        });
    }
}
