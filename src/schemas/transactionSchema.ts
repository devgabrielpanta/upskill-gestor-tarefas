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
  }

  appendTransaction(transaction: Transaction): void {
    this.table.tBodies[0].appendChild(transaction.transactionRow);
  }

  deleteTransaction(transaction: Transaction): void {
    this.transactions = this.transactions.filter(
      (t) => t.id !== transaction.id,
    );
    this.table.tBodies[0].removeChild(transaction.transactionRow);
  }
}

export class Transaction implements TransactionType {
  id: string;
  date: Date;
  amount: number;
  description: string;
  type: "income" | "expense";
  stakeholder: StakeholderType;
  transactionRow: HTMLTableRowElement;
  filled: boolean = false;
  lineThroughElement: HTMLHRElement = this.lineThrough();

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
    this.transactionRow = this.createTransactionElement();
    this.id = new Date().getTime().toString();
  }

  handleFilledToggle() {
    this.filled = !this.filled;
    if (this.filled) {
      this.transactionRow.appendChild(this.lineThroughElement);
      this.transactionRow.classList.add("opacity-50");
    } else {
      this.transactionRow.removeChild(this.lineThroughElement);
      this.transactionRow.classList.remove("opacity-50");
    }
  }

  lineThrough() {
    const line = document.createElement("hr");
    line.className = "absolute top-1/2 left-14 w-[calc(100%-15rem)] border-t-2";
    if (this.type === "income") {
      line.classList.add("border-[var(--color-success-content)]/40");
    } else {
      line.classList.add("border-error/40");
    }
    return line;
  }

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
