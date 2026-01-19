import { stakeholderModal, stakeholderList, deleteStakeholderModal, } from "../main.js";
export class AppStakeholderForm extends HTMLElement {
    constructor() {
        super(...arguments);
        this.modal = stakeholderModal;
        this.form = document.getElementById("stakeholderForm");
        this.btnCloseModal = this.modal.querySelector(".close-modal");
        this.action = "create";
        this.stakeholder = null;
        // Delete Modal elements
        this.deleteModal = deleteStakeholderModal;
        this.btnConfirmDelete = this.deleteModal.querySelector("#confirmDeleteStakeholder");
        this.btnCancelDelete = this.deleteModal.querySelector("#cancelDeleteStakeholder");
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
        this.inputName = this.form.querySelector('input[name="name"]');
    }
    bindEvents() {
        this.form.addEventListener("submit", (event) => this.handleSubmit(event));
        // Toggle customer/supplier radio buttons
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
        // Edit/Delete Transaction Listeners
        document.addEventListener("editStakeholder", (event) => {
            const stakeholder = event.detail.stakeholder;
            this.setStakeholderData(stakeholder);
            this.action = "edit";
            this.modal.showModal();
        });
        document.addEventListener("deleteStakeholder", (event) => {
            this.action = "delete";
            this.deleteModal.showModal();
        });
        // Delete Modal Listeners
        this.btnConfirmDelete.addEventListener("click", () => {
            if (this.stakeholder) {
                stakeholderList.deleteStakeholder(this.stakeholder);
            }
            this.resetAndClose();
        });
        this.btnCancelDelete.addEventListener("click", () => {
            this.resetAndClose();
        });
    }
    setStakeholderData(stakeholder) {
        this.stakeholder = stakeholder;
        this.inputName.value = stakeholder.name;
        if (stakeholder.role === "customer") {
            this.inputCustomer.checked = true;
            this.inputSupplier.checked = false;
        }
        else {
            this.inputSupplier.checked = true;
            this.inputCustomer.checked = false;
        }
    }
    resetAndClose() {
        this.modal.close();
        this.deleteModal.close();
        this.form.reset();
        this.action = "create";
        this.stakeholder = null;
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
            active: true,
        };
        if (this.action === "edit" && this.stakeholder) {
            stakeholderData.id = this.stakeholder.id;
            stakeholderList.updateStakeholder(stakeholderData);
        }
        else {
            stakeholderList.addStakeholder(stakeholderData);
        }
        this.resetAndClose();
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
