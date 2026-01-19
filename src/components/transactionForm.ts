import { Transaction } from "../schemas/transactionSchema.js";
import {
  transactionList,
  transactionsModal,
  deleteTransactionsModal,
  stakeholderList,
} from "../main.js";
import { StakeholderType, Stakeholder } from "../schemas/stakeholderSchema.js";
import { TransactionType } from "../schemas/transactionSchema.js";

export class AppTransactionForm extends HTMLElement {
  modal: HTMLDialogElement = transactionsModal;
  form: HTMLFormElement = document.getElementById(
    "transactionsForm",
  ) as HTMLFormElement;
  btnCloseModal: HTMLButtonElement = this.modal.querySelector(
    ".close-modal",
  ) as HTMLButtonElement;
  action: "edit" | "delete" | "create" = "create";
  transaction: Transaction | null = null;
  stakeholder: Stakeholder | null = null;

  // Form elements
  inputExpense?: HTMLInputElement;
  inputIncome?: HTMLInputElement;
  inputAmount?: HTMLInputElement;
  inputDate?: HTMLInputElement;
  inputDescription?: HTMLInputElement;
  selectStakeholder?: HTMLSelectElement;

  // Delete Modal elements
  deleteModal: HTMLDialogElement = deleteTransactionsModal;
  btnConfirmDelete: HTMLButtonElement = this.deleteModal.querySelector(
    "#confirmDeleteTransaction",
  ) as HTMLButtonElement;
  btnCancelDelete: HTMLButtonElement = this.deleteModal.querySelector(
    "#cancelDeleteTransaction",
  ) as HTMLButtonElement;

  connectedCallback() {
    this.btnCloseModal.addEventListener("click", () => {
      this.resetAndClose();
    });
    this.render();
    this.cachedElements();
    this.bindEvents();
  }

  cachedElements() {
    this.inputExpense = this.form.querySelector(
      'input[name="expenseTransaction"]',
    ) as HTMLInputElement;

    this.inputIncome = this.form.querySelector(
      'input[name="incomeTransaction"]',
    ) as HTMLInputElement;

    this.inputAmount = this.form.querySelector(
      'input[name="value"]',
    ) as HTMLInputElement;

    this.selectStakeholder = this.form.querySelector(
      'select[name="stakeholder"]',
    ) as HTMLSelectElement;

    this.inputDate = this.form.querySelector(
      'input[name="date"]',
    ) as HTMLInputElement;

    this.inputDescription = this.form.querySelector(
      'input[name="description"]',
    ) as HTMLInputElement;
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

    // Edit/Delete Transaction Listeners
    document.addEventListener("editTransaction", (event: Event) => {
      const transaction = (event as CustomEvent).detail.transaction;
      this.setTransactionData(transaction);
      this.action = "edit";
      this.modal.showModal();
    });
    document.addEventListener("deleteTransaction", (event: Event) => {
      this.action = "delete";
      this.modal.showModal();
      this.deleteModal.showModal();
    });

    // Delete Modal Listeners
    this.btnConfirmDelete.addEventListener("click", () => {
      if (this.transaction) {
        transactionList.deleteTransaction(this.transaction);
      }
      this.resetAndClose();
    });

    this.btnCancelDelete.addEventListener("click", () => {
      this.resetAndClose();
    });

    // Add Transaction for Stakeholder Listener
    document.addEventListener(
      "addTransactionForStakeholder",
      (event: Event) => {
        const stakeholder = (event as CustomEvent).detail.stakeholder;
        this.addTransactionForStakeholder(stakeholder);
      },
    );
  }

  addTransactionForStakeholder(stakeholder: Stakeholder): void {
    this.stakeholder = stakeholder;
    this.action = "create";
    this.modal.showModal();
    this.listStakeholders();
    if (this.selectStakeholder) {
      this.selectStakeholder.value = stakeholder.id;
    }
  }

  setTransactionData(transaction: Transaction) {
    this.transaction = transaction;
    this.inputAmount!.value = transaction.amount.toString();
    this.inputDate!.valueAsDate = transaction.date;
    this.inputDescription!.value = transaction.description;
    this.selectStakeholder!.value = transaction.stakeholder.id;
    if (this.selectStakeholder) {
      Array.from(this.selectStakeholder?.options).forEach((option) => {
        if (option.value === transaction.stakeholder.id) {
          option.selected = true;
        } else {
          option.selected = false;
        }
      });
    }
    if (transaction.type === "income") {
      this.inputIncome!.checked = true;
      this.inputExpense!.checked = false;
    } else {
      this.inputExpense!.checked = true;
      this.inputIncome!.checked = false;
    }
  }

  resetAndClose() {
    this.modal.close();
    this.deleteModal.close();
    this.form.reset();
    this.action = "create";
    this.transaction = null;
    if (this.selectStakeholder) {
      this.selectStakeholder.innerHTML = `<option disabled selected>Selecione...</option>`;
    }
  }

  listStakeholders() {
    if (this.selectStakeholder) {
      if (this.action !== "create" && this.transaction) {
        this.selectStakeholder.innerHTML = this.createStakeholderOption(
          this.transaction.stakeholder,
          true,
        ).outerHTML;
      }
      if (this.action === "create" && this.stakeholder) {
        this.selectStakeholder.innerHTML = this.createStakeholderOption(
          this.stakeholder,
          true,
        ).outerHTML;
      } else {
        stakeholderList.stakeholders.forEach((stakeholder) => {
          const option = this.createStakeholderOption(stakeholder);
          this.selectStakeholder!.appendChild(option);
        });
      }
    }
  }

  createStakeholderOption(
    stakeholder: StakeholderType,
    selected: boolean = false,
  ): HTMLOptionElement {
    const option = document.createElement("option");
    option.value = stakeholder.id;
    option.textContent = stakeholder.name;
    if (selected) {
      option.setAttribute("selected", "true");
    }
    return option;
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
        (s) => s.id === (data.get("stakeholder") as string),
      )!,
      filled: false,
    };
    if (this.action === "edit" && this.transaction) {
      transactionData.id = this.transaction.id;
      transactionList.updateTransaction(transactionData);
    } else {
      transactionList.addTransaction(transactionData);
    }
    this.resetAndClose();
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
