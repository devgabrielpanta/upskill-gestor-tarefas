import { TransactionType } from "../schemas/transactionSchema";
import {
  transactionList,
  transactionsModal,
  stakeholderList,
} from "../main.js";

export class AppTransactionForm extends HTMLElement {
  modal: HTMLDialogElement = transactionsModal;
  form: HTMLFormElement = document.getElementById(
    "transactionsForm"
  ) as HTMLFormElement;
  btnCloseModal: HTMLButtonElement = this.modal.querySelector(
    ".close-modal"
  ) as HTMLButtonElement;

  inputExpense?: HTMLInputElement;
  inputIncome?: HTMLInputElement;
  inputAmount?: HTMLInputElement;
  selectStakeholder?: HTMLSelectElement;

  connectedCallback() {
    this.btnCloseModal.addEventListener("click", () => {
      this.modal.close();
    });
    this.render();
    this.cachedElements();
    this.bindEvents();
  }

  cachedElements() {
    this.inputExpense = this.form.querySelector(
      'input[name="expenseTransaction"]'
    ) as HTMLInputElement;

    this.inputIncome = this.form.querySelector(
      'input[name="incomeTransaction"]'
    ) as HTMLInputElement;

    this.inputAmount = this.form.querySelector(
      'input[name="value"]'
    ) as HTMLInputElement;

    this.selectStakeholder = this.form.querySelector(
      'select[name="stakeholder"]'
    ) as HTMLSelectElement;
  }

  bindEvents() {
    this.form.addEventListener("submit", (event) => this.handleSubmit(event));

    // Toggle income/expense radio buttons
    if (this.inputExpense) {
      this.inputExpense.addEventListener("change", (event) => {
        this.inputIncome!.checked = !(event.target as HTMLInputElement).checked;
      });
    }
    if (this.inputIncome) {
      this.inputIncome.addEventListener("change", (event) => {
        this.inputExpense!.checked = !(event.target as HTMLInputElement)
          .checked;
      });
    }

    // Format amount input as currency
    if (this.inputAmount) {
      this.inputAmount.addEventListener("input", (event) => {
        const input = event.target as HTMLInputElement;
        let value = input.value.replace(/\D/g, "");
        value = (Number(value) / 100).toFixed(2);
        input.value = value.toString().replace(".", ",");
      });
    }

    // Update stakeholder list when modal is opened
    const observer = new MutationObserver(() => {
      if (this.modal.open) {
        this.listStakeholders();
      }
    });

    observer.observe(this.modal, {
      attributes: true,
      attributeFilter: ["open"],
    });
  }

  displayModal() {
    this.modal.showModal();
  }

  listStakeholders() {
    if (this.selectStakeholder) {
      this.selectStakeholder.innerHTML = `<option disabled selected>Selecione...</option>`;
      stakeholderList.stakeholders.forEach((stakeholder) => {
        const option = document.createElement("option");
        option.value = stakeholder.id;
        option.textContent = stakeholder.name;
        this.selectStakeholder!.appendChild(option);
      });
    }
  }

  handleSubmit(event: Event) {
    event.preventDefault();
    const data = new FormData(this.form);
    const type = this.inputIncome!.checked ? "income" : "expense";
    const transactionData: TransactionType = {
      id: new Date().getTime().toString(),
      date: new Date(data.get("date") as string),
      amount: Number((data.get("value") as string).replace(",", ".")),
      description: data.get("description") as string,
      type: type,
      stakeholder: stakeholderList.stakeholders.find(
        (s) => s.id === (data.get("stakeholder") as string)
      )!,
    };
    transactionList.addTransaction(transactionData);
    this.form.reset();
    this.modal.close();
  }

  render() {
    this.form.innerHTML = /*html*/ `
        <fieldset class="fieldset">
            <legend class="fieldset-legend">Cliente/Fornecedor</legend>
            <select name="stakeholder" class="select">
            <option disabled selected>Selecione...</option>
            </select>
        </fieldset>

        <fieldset class="grid grid-cols-1 md:grid-cols-2 space-y-2">
            <label for="expenseTransaction">
            <input
                type="radio"
                name="expenseTransaction"
                value="expense"
                class="radio radio-primary"
                checked
            />
            Despesa
            </label>
            <label for="incomeTransaction">
            <input
                type="radio"
                name="incomeTransaction"
                value="income"
                class="radio radio-primary"
            />
            Receita
            </label>
        </fieldset>

        <fieldset class="fieldset">
            <label for="date" class="fieldset-legend">Data</label>
            <input name="date" type="date" class="input" required />
        </fieldset>

        <fieldset class="fieldset">
            <label for="value" class="fieldset-legend">Valor</label>
            <input name="value" type="text" class="input" value="" required />
        </fieldset>

        <fieldset class="fieldset col-span-2">
            <label for="description" class="fieldset-legend">Descrição</label>
            <input
            name="description"
            type="text"
            class="input w-full"
            value=""
            required
            />
        </fieldset>
        
        <button type="submit" class="btn btn-primary col-span-2">Salvar</button>
    `;
  }
}
