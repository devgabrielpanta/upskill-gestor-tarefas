import { Transaction } from "../schemas/transactionSchema";
export class AppTransactions extends HTMLElement {
    constructor() {
        super(...arguments);
        this.provider = null;
        this.table = this.tableElement();
        this.transactions = [];
    }
    connectedCallback() {
        this.render();
        this.provider = this.closest("app-provider");
        this.provider?.subscribe(this);
    }
    addTransaction(transaction) {
        const newTransaction = new Transaction(transaction.date, transaction.amount, transaction.description, transaction.type, transaction.stakeholder);
        this.transactions.push(newTransaction);
        this.appendTransaction(newTransaction);
    }
    appendTransaction(transaction) {
        this.table.tBodies[0].appendChild(transaction.transactionRow);
    }
    tableElement() {
        const table = document.createElement("table");
        table.id = "transactionTable";
        table.className = "table table-zebra";
        const thead = document.createElement("thead");
        thead.innerHTML = /* html */ `
        <tr>
            <th class="w-10 text-xs">
            ✔️
            </th>
            <th>Data</th>
            <th>Parte Interessada</th>
            <th>Descrição</th>
            <th>Entradas</th>
            <th>Saídas</th>
            <th class="w-20"></th>
        </tr>
    `;
        const tbody = document.createElement("tbody");
        table.appendChild(thead);
        table.appendChild(tbody);
        return table;
    }
    render() {
        this.innerHTML = /* html */ `
        <section class="flex flex-col w-full p-4">
            <h2 class="text-2xl font-bold mb-4">Transações</h2>
            ${this.table.outerHTML}
        </section>
    `;
    }
}
