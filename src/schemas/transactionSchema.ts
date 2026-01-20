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
  totalIncomeElement: HTMLTableCellElement = document.getElementById(
    "totalIncome",
  ) as HTMLTableCellElement;
  totalExpenseElement: HTMLTableCellElement = document.getElementById(
    "totalExpense",
  ) as HTMLTableCellElement;
  transactionCountElement: HTMLSpanElement = document.getElementById(
    "transactionCount",
  ) as HTMLSpanElement;
  totalIncome: number = 0;
  totalExpense: number = 0;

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
    this.updatedTotals(transaction.amount, transaction.type);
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
    this.updatedTotals(-current.amount, current.type);
    current.date = transaction.date;
    current.amount = transaction.amount;
    current.description = transaction.description;
    current.type = transaction.type;
    current.stakeholder = transaction.stakeholder;
    current.transactionRow.update(transaction);

    this.updatedTotals(current.amount, current.type);

    feedbackAlert.feedbackSuccess("Transação atualizada com sucesso!");
  }

  deleteTransaction(transaction: TransactionType): void {
    const index = this.transactions.findIndex((t) => t.id === transaction.id);
    if (index === -1) {
      feedbackAlert.feedbackError("Transação não encontrada para exclusão.");
      return;
    }
    const current = this.transactions[index];
    this.transactions.splice(index, 1);
    this.table.tBodies[0].removeChild(current.transactionRow.tr);
    current.transactionRow.destroy();

    this.updatedTotals(-current.amount, current.type);

    feedbackAlert.feedbackSuccess("Transação excluída com sucesso!");
  }

  updatedTotals(amount: number, type: "income" | "expense"): void {
    this.totalIncome += type === "income" ? amount : 0;
    this.totalExpense += type === "expense" ? amount : 0;

    this.totalIncomeElement.textContent = this.totalIncome.toFixed(2);
    this.totalExpenseElement.textContent = (-this.totalExpense).toFixed(2);

    this.updatedCounts();
  }

  updatedCounts(): void {
    const count = this.transactions.length;
    switch (count) {
      case 0:
        this.transactionCountElement.textContent = "Nenhuma transação";
        break;
      case 1:
        this.transactionCountElement.textContent = "1 transação";
        break;
      default:
        this.transactionCountElement.textContent = `${count} transações`;
    }
  }

  sortByField(sortBy: keyof TransactionType, newOrder: "asc" | "desc"): void {
    this.transactions.sort((a, b) => {
      let aValue = a[sortBy];
      let bValue = b[sortBy];
      if (aValue instanceof Date && bValue instanceof Date) {
        aValue = aValue.getTime();
        bValue = bValue.getTime();
      }
      if (newOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    this.table.tBodies[0].innerHTML = "";
    this.transactions.forEach((transaction) => {
      this.appendTransaction(transaction);
    });
  }

  filterByQuery(query: string): void {
    const normalizedQuery = query.trim().toLowerCase();

    const hasNumber = /\d/.test(normalizedQuery);

    this.transactions.forEach((transaction) => {
      if (query.trim() === "") {
        transaction.transactionRow.tr.style.display = "";
        return;
      }
      let matches = false;

      // 🔤 Busca textual
      if (!hasNumber) {
        matches =
          transaction.description.toLowerCase().includes(normalizedQuery) ||
          transaction.stakeholder.name.toLowerCase().includes(normalizedQuery);
      }

      // 🔢 Busca numérica (data e/ou valor)
      if (hasNumber) {
        const amountAsString = transaction.amount.toString();

        const dateAsString = transaction.date
          .toLocaleDateString("pt-BR") // ex: 10/01/2025
          .toLowerCase();

        matches =
          amountAsString.includes(normalizedQuery) ||
          dateAsString.includes(normalizedQuery);
      }

      transaction.transactionRow.tr.style.display = matches ? "" : "none";
    });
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
    line.className = "absolute top-1/2 left-14 w-[calc(100%-12rem)] border-t-2";
    if (this.type === "income") {
      console.log("income line");
      line.classList.add("border-green-500/40");
    } else {
      line.classList.add("border-red-500/40");
    }
    return line;
  }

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
}
