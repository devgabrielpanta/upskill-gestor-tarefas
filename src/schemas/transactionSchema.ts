import { feedbackAlert } from "../main.js";
import { StakeholderType } from "./stakeholderSchema.js";

export interface TransactionType {
  id: string;
  date: Date;
  amount: number;
  description: string;
  type: "income" | "expense";
  stakeholder: StakeholderType;
  filled: boolean;
}
export class TransactionList {
  transactions: Transaction[] = [];
  table: HTMLTableElement = document.getElementById(
    "taskTable",
  ) as HTMLTableElement;

  addTransaction(transaction: TransactionType): void {
    const newTransaction = new Transaction(
      transaction.date,
      transaction.amount,
      transaction.description,
      transaction.type,
      transaction.stakeholder,
    );

    this.transactions.push(newTransaction);
    this.appendTransaction(newTransaction);
    feedbackAlert.feedbackSuccess("Transação adicionada com sucesso!");
  }

  appendTransaction(transaction: Transaction): void {
    this.table.tBodies[0].appendChild(transaction.transactionRow.tr);
  }

  updateTransaction(transaction: TransactionType): void {
    const index = this.transactions.findIndex((t) => t.id === transaction.id);
    if (index === -1) {
      feedbackAlert.feedbackError("Transação não encontrada para atualização.");
      return;
    }
    const current = this.transactions[index];
    current.date = transaction.date;
    current.amount = transaction.amount;
    current.description = transaction.description;
    current.type = transaction.type;
    current.stakeholder = transaction.stakeholder;
    current.transactionRow.update(transaction);

    feedbackAlert.feedbackSuccess("Transação atualizada com sucesso!");
  }

  deleteTransaction(transaction: TransactionType): void {
    const index = this.transactions.findIndex((t) => t.id === transaction.id);
    if (index === -1) {
      feedbackAlert.feedbackError("Transação não encontrada para exclusão.");
      return;
    }
    const current = this.transactions[index];
    this.table.tBodies[0].removeChild(current.transactionRow.tr);
    current.transactionRow.destroy();
    feedbackAlert.feedbackSuccess("Transação excluída com sucesso!");
  }
}

export class Transaction implements TransactionType {
  id: string;
  date: Date;
  amount: number;
  description: string;
  type: "income" | "expense";
  stakeholder: StakeholderType;
  filled: boolean = false;
  lineThroughElement: HTMLHRElement;
  transactionRow: TransactionRow;

  constructor(
    date: Date,
    amount: number,
    description: string,
    type: "income" | "expense",
    stakeholder: StakeholderType,
  ) {
    this.date = date;
    this.amount = amount;
    this.description = description;
    this.type = type;
    this.stakeholder = stakeholder;
    this.id = new Date().getTime().toString();
    this.lineThroughElement = this.lineThrough();
    this.transactionRow = new TransactionRow(this);
    this.bindEvents();
  }

  bindEvents() {
    const btnEdit = this.transactionRow.tr.querySelector(
      "#transactionRow-btnEdit",
    );
    if (btnEdit) {
      btnEdit.addEventListener("click", () => {
        this.startEditOrDelete(false);
      });
    }

    const btnDelete = this.transactionRow.tr.querySelector(
      "#transactionRow-btnDelete",
    );
    if (btnDelete) {
      btnDelete.addEventListener("click", () => {
        this.startEditOrDelete(true);
      });
    }

    const checkbox = this.transactionRow.tr.querySelector(
      "input[type='checkbox']",
    );
    if (checkbox) {
      checkbox.addEventListener("change", () => {
        this.handleFilledToggle();
      });
    }
  }

  handleFilledToggle() {
    this.filled = !this.filled;
    if (this.filled) {
      this.transactionRow.tr.appendChild(this.lineThroughElement);
      this.transactionRow.tr.classList.add("opacity-50");
    } else {
      this.transactionRow.tr.removeChild(this.lineThroughElement);
      this.transactionRow.tr.classList.remove("opacity-50");
    }
  }

  lineThrough() {
    const line = document.createElement("hr");
    line.className = "absolute top-1/2 left-14 w-[calc(100%-20rem)] border-t-2";
    if (this.type === "income") {
      console.log("income line");
      line.classList.add("border-green-500/40");
    } else {
      line.classList.add("border-red-500/40");
    }
    return line;
  }

  /**
  createTransactionElement(): HTMLTableRowElement {

    const tr = document.createElement("tr");
    tr.className = "relative";

    // Checkbox
    const filled = document.createElement("td");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "checkbox checkbox-xs";
    if (this.type === "income") {
      checkbox.classList.add("checkbox-success");
    } else {
      checkbox.classList.add("checkbox-error");
    }
    checkbox.checked = this.filled;
    filled.appendChild(checkbox);

    // Date
    const date = document.createElement("td");
    date.textContent = this.date.toLocaleDateString();

    // Description
    const description = document.createElement("td");
    description.textContent = this.description;

    // Stakeholder
    const stakeholder = document.createElement("td");
    stakeholder.textContent = this.stakeholder.name;

    // Income and Expense
    const income = document.createElement("td");
    income.textContent = "-";

    const expense = document.createElement("td");
    expense.textContent = "-";

    if (this.type === "income") {
      income.textContent = this.amount.toFixed(2);
      income.className = "text-green-600";
    } else {
      expense.textContent = (-this.amount).toFixed(2);
      expense.className = "text-red-600";
    }

    // Edit Button
    const btnEdit = document.createElement("button");
    btnEdit.className =
      "btn btn-xs btn-neutral btn-square tooltip tooltip-left";
    btnEdit.setAttribute("data-tip", "Editar");
    btnEdit.setAttribute("data-action", "edit");
    btnEdit.textContent = "✏️";

    // Delete Button
    const btnDelete = document.createElement("button");
    btnDelete.className =
      "btn btn-xs btn-neutral btn-square tooltip tooltip-left";
    btnDelete.setAttribute("data-tip", "Excluir");
    btnDelete.setAttribute("data-action", "delete");
    btnDelete.textContent = "🗑️";

    // Buttons Wrapper
    const btnWrapper = document.createElement("td");
    btnWrapper.className = "flex gap-2 w-fit";
    btnWrapper.appendChild(btnEdit);
    btnWrapper.appendChild(btnDelete);

    tr.appendChild(filled);
    tr.appendChild(date);
    tr.appendChild(stakeholder);
    tr.appendChild(description);
    tr.appendChild(income);
    tr.appendChild(expense);
    tr.appendChild(btnWrapper);

    checkbox.addEventListener("change", (e) => {
      this.handleFilledToggle();
    });

    btnEdit.addEventListener("click", () => {
      this.startEditOrDelete(false);
    });

    btnDelete.addEventListener("click", (e) => {
      this.startEditOrDelete(true);
    });

    return tr;
  }
    */
  startEditOrDelete(deleting: boolean = false): void {
    const edit = new CustomEvent("editTransaction", {
      detail: { transaction: this },
    });
    document.dispatchEvent(edit);

    if (deleting) {
      const deleteEvent = new CustomEvent("deleteTransaction", {});
      document.dispatchEvent(deleteEvent);
    }
  }
}

class TransactionRow {
  private data: TransactionType;
  tr!: HTMLTableRowElement;

  // Referências aos elementos do DOM
  private checkbox!: HTMLInputElement;
  private dateTd!: HTMLTableCellElement;
  private descriptionTd!: HTMLTableCellElement;
  private stakeholderTd!: HTMLTableCellElement;
  private incomeTd!: HTMLTableCellElement;
  private expenseTd!: HTMLTableCellElement;

  constructor(data: TransactionType) {
    this.data = data;
    this.tr = this.render();
  }

  /* ==========================
   * PUBLIC API
   * ========================== */

  public render(): HTMLTableRowElement {
    this.tr = document.createElement("tr");
    this.tr.className = "relative";
    this.tr.dataset.id = this.data.id;

    this.tr.append(
      this.createCheckboxTd(),
      this.createDateTd(),
      this.createStakeholderTd(),
      this.createDescriptionTd(),
      this.createIncomeTd(),
      this.createExpenseTd(),
      this.createActionsTd(),
    );

    this.updateDOM();
    return this.tr;
  }

  /**
   * Atualiza os dados internos e reflete no DOM
   * Use após CREATE / UPDATE
   */
  public update(data: Partial<TransactionType>) {
    this.data = { ...this.data, ...data };
    this.updateDOM();
  }

  /**
   * Remove o elemento do DOM
   * Use após DELETE
   */
  public destroy() {
    this.tr.remove();
  }

  /* ==========================
   * DOM UPDATE
   * ========================== */

  private updateDOM() {
    this.checkbox.checked = this.data.filled;
    this.checkbox.className = "checkbox checkbox-xs";
    this.checkbox.classList.add(
      this.data.type === "income" ? "checkbox-success" : "checkbox-error",
    );

    this.dateTd.textContent = this.data.date.toLocaleDateString();
    this.descriptionTd.textContent = this.data.description;
    this.stakeholderTd.textContent = this.data.stakeholder.name;

    this.incomeTd.textContent = "-";
    this.expenseTd.textContent = "-";
    this.incomeTd.className = "";
    this.expenseTd.className = "";

    if (this.data.type === "income") {
      this.incomeTd.textContent = this.data.amount.toFixed(2);
      this.incomeTd.className = "text-green-600";
    } else {
      this.expenseTd.textContent = (-this.data.amount).toFixed(2);
      this.expenseTd.className = "text-red-600";
    }
  }

  /* ==========================
   * TD CREATORS
   * ========================== */

  private createCheckboxTd(): HTMLTableCellElement {
    const td = document.createElement("td");

    this.checkbox = document.createElement("input");
    this.checkbox.type = "checkbox";
    this.checkbox.className = "checkbox checkbox-xs";

    td.appendChild(this.checkbox);
    return td;
  }

  private createDateTd() {
    this.dateTd = document.createElement("td");
    return this.dateTd;
  }

  private createDescriptionTd() {
    this.descriptionTd = document.createElement("td");
    return this.descriptionTd;
  }

  private createStakeholderTd() {
    this.stakeholderTd = document.createElement("td");
    return this.stakeholderTd;
  }

  private createIncomeTd() {
    this.incomeTd = document.createElement("td");
    return this.incomeTd;
  }

  private createExpenseTd() {
    this.expenseTd = document.createElement("td");
    return this.expenseTd;
  }

  private createActionsTd(): HTMLTableCellElement {
    const td = document.createElement("td");
    td.className = "flex gap-2 w-fit";

    const btnEdit = document.createElement("button");
    btnEdit.id = "transactionRow-btnEdit";
    btnEdit.className =
      "btn btn-xs btn-neutral btn-square tooltip tooltip-left";
    btnEdit.dataset.tip = "Editar";
    btnEdit.textContent = "✏️";

    const btnDelete = document.createElement("button");
    btnDelete.id = "transactionRow-btnDelete";

    btnDelete.className =
      "btn btn-xs btn-neutral btn-square tooltip tooltip-left";
    btnDelete.dataset.tip = "Excluir";
    btnDelete.textContent = "🗑️";

    td.append(btnEdit, btnDelete);
    return td;
  }

  /* ==========================
   * ACTIONS
   * ========================== */

  private handleFilledToggle() {
    this.data.filled = this.checkbox.checked;
    // 🔔 aqui você pode disparar um update no backend
  }

  private startEdit(isDelete: boolean) {}
}
