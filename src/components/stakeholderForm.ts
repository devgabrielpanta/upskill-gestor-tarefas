import { stakeholderModal, stakeholderList } from "../main.js";
import { StakeholderType } from "../schemas/stakeholderSchema.js";

export class AppStakeholderForm extends HTMLElement {
  modal: HTMLDialogElement = stakeholderModal;
  form: HTMLFormElement = document.getElementById(
    "stakeholderForm"
  ) as HTMLFormElement;
  btnCloseModal: HTMLButtonElement = this.modal.querySelector(
    ".close-modal"
  ) as HTMLButtonElement;

  inputCustomer?: HTMLInputElement;
  inputSupplier?: HTMLInputElement;

  connectedCallback() {
    this.btnCloseModal.addEventListener("click", () => {
      this.modal.close();
    });
    this.render();
    this.cachedElements();
    this.bindEvents();
  }

  cachedElements() {
    this.inputCustomer = this.form.querySelector(
      'input[name="customerStakeholder"]'
    ) as HTMLInputElement;

    this.inputSupplier = this.form.querySelector(
      'input[name="supplierStakeholder"]'
    ) as HTMLInputElement;
  }

  bindEvents() {
    this.form.addEventListener("submit", (event) => this.handleSubmit(event));

    // Toggle income/expense radio buttons
    if (this.inputCustomer) {
      this.inputCustomer.addEventListener("change", (event) => {
        this.inputSupplier!.checked = !(event.target as HTMLInputElement)
          .checked;
      });
    }
    if (this.inputSupplier) {
      this.inputSupplier.addEventListener("change", (event) => {
        this.inputCustomer!.checked = !(event.target as HTMLInputElement)
          .checked;
      });
    }
  }

  handleSubmit(event: Event) {
    event.preventDefault();
    const data = new FormData(this.form);
    const role = this.inputCustomer!.checked ? "customer" : "supplier";
    const stakeholderData: StakeholderType = {
      id: new Date().getTime().toString(),
      name: data.get("name") as string,
      role: role,
      iconUrl: "src/assets/icons/user-icon.svg" as string,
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
