import { transactionList } from "./main.js";
export class AppRouter extends HTMLElement {
    constructor() {
        super(...arguments);
        this.route = "home";
        this.provider = null;
        this.handlePopState = () => {
            console.log("Popstate event detected");
            this.syncRouteWithUrl();
        };
    }
    connectedCallback() {
        this.provider = this.closest("app-provider");
        this.provider?.subscribe(this);
        this.syncRouteWithUrl();
        window.addEventListener("popstate", this.handlePopState);
    }
    disconnectedCallback() {
        this.provider?.unsubscribe(this);
        window.removeEventListener("popstate", this.handlePopState);
    }
    syncRouteWithUrl() {
        const params = new URLSearchParams(window.location.search);
        const page = params.get("page") || "home";
        this.route = page;
        this.setContent();
    }
    onRouteChange(route) {
        this.route = route;
        this.updateUrl();
        this.setContent();
    }
    updateUrl() {
        const url = new URL(window.location.href);
        url.searchParams.set("page", this.route);
        window.history.pushState({}, "", url);
    }
    setContent() {
        const sectionTransactions = document.getElementById("sectionTransactions");
        switch (this.route) {
            case "transactions":
                sectionTransactions.appendChild(transactionList.table);
                break;
            default:
                sectionTransactions.style.display = "block";
        }
    }
}
