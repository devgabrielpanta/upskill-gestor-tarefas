export class AppNav extends HTMLElement {
    constructor() {
        super(...arguments);
        this.provider = null;
    }
    connectedCallback() {
        this.render();
        this.cacheElements();
        this.bindEvents();
        this.provider = this.closest("app-provider");
        this.provider?.subscribe(this);
    }
    disconnectedCallback() {
        this.provider?.unsubscribe(this);
    }
    cacheElements() {
        this.navLinks = this.querySelectorAll("a");
    }
    bindEvents() {
        if (!this.navLinks)
            return;
        this.navLinks.forEach((link) => {
            link.addEventListener("click", (event) => {
                event.preventDefault();
                const linkValue = link.getAttribute("href");
                if (!linkValue)
                    return;
                const route = linkValue.substring(1);
                this.provider?.setRoute(route);
            });
        });
    }
    onRouteChange(route) {
        if (!this.navLinks)
            return;
        this.navLinks.forEach((link) => {
            const linkValue = link.getAttribute("href");
            if (!linkValue)
                return;
            const linkRoute = linkValue.substring(1);
            if (linkRoute === route) {
                link.className = "btn btn-soft btn-primary w-full";
            }
            else {
                link.className = "btn btn-ghost w-full";
            }
        });
    }
    /* ---------------- RENDER ESTÁTICO ---------------- */
    render() {
        this.innerHTML = /* html */ `
        <ul class="menu gap-4 w-full my-10">
        <li>
          <a href="#home">
            <!-- Home -->
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M3 12l9-9 9 9M4 10v10a1 1 0 001 1h5m4 0h5a1 1 0 001-1V10" />
            </svg>
            <span>Home</span>
          </a>
        </li>

        <li>
          <a href="#transactions">
            <!-- Transactions -->
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M9 12h6m-6 4h6M7 4h10a2 2 0 012 2v12a2 2 0 01-2 2H7a2 2 0 01-2-2V6a2 2 0 012-2z" />
            </svg>
            <span>Transactions</span>
          </a>
        </li>

        <li>
          <a href="#stakeholders">
            <!-- Stakeholders -->
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24"
              stroke="currentColor" stroke-width="1.8">
              <path stroke-linecap="round" stroke-linejoin="round"
                d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2m4 0H4a2 2 0 00-2 2v9a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
            </svg>
            <span>Stakeholders</span>
          </a>
        </li>
      </ul>
    `;
    }
}
