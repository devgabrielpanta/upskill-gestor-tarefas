import { stakeholderModal, stakeholderList } from "../main.js";
export class AppStakeholderForm extends HTMLElement {
    constructor() {
        super(...arguments);
        this.modal = stakeholderModal;
        this.form = document.getElementById("stakeholderForm");
        this.btnCloseModal = this.modal.querySelector(".close-modal");
    }
    connectedCallback() {
        this.btnCloseModal.addEventListener("click", () => {
            this.modal.close();
        });
        this.render();
        this.cachedElements();
        this.bindEvents();
    }
    cachedElements() {
        this.inputCustomer = this.form.querySelector('input[name="customerStakeholder"]');
        this.inputSupplier = this.form.querySelector('input[name="supplierStakeholder"]');
    }
    bindEvents() {
        this.form.addEventListener("submit", (event) => this.handleSubmit(event));
        // Toggle income/expense radio buttons
        if (this.inputCustomer) {
            this.inputCustomer.addEventListener("change", (event) => {
                this.inputSupplier.checked = !event.target
                    .checked;
            });
        }
        if (this.inputSupplier) {
            this.inputSupplier.addEventListener("change", (event) => {
                this.inputCustomer.checked = !event.target
                    .checked;
            });
        }
    }
    handleSubmit(event) {
        event.preventDefault();
        const data = new FormData(this.form);
        const role = this.inputCustomer.checked ? "customer" : "supplier";
        const stakeholderData = {
            id: new Date().getTime().toString(),
            name: data.get("name"),
            role: role,
            iconUrl: "src/assets/icons/user-icon.svg",
        };
        stakeholderList.addStakeholder(stakeholderData);
        this.form.reset();
        this.modal.close();
    }
    render() {
        this.form.innerHTML = /* html */ `
        <fieldset class="grid grid-cols-2 space-y-2">
            <label for="customerStakeholder">
            <input
                type="radio"
                name="customerStakeholder"
                value="customer"
                class="radio radio-primary"
                checked
            />
            Cliente
            </label>
            <label for="supplierStakeholder">
            <input
                type="radio"
                name="supplierStakeholder"
                value="supplier"
                class="radio radio-primary"
            />
            Fornecedor
            </label>
        </fieldset>
        <div class="flex flex-col md:flex-row justify-start md:justify-center items-center w-full">
            <div class="w-20 h-full flex items-start justify-center">
                <img class="w-5 h-auto" src="src/assets/icons/user-icon.svg" alt="User Icon"/>
            </div>
            <fieldset class="fieldset w-full">
                <label for="name" class="fieldset-legend">Nome</label>
                <input
                name="name"
                type="text"
                class="input w-full"
                value=""
                required
                />
            </fieldset>
        </div>
        <button type="submit" class="btn btn-primary col-span-2">Salvar</button>
    `;
    }
}
