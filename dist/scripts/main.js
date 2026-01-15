import { app } from "./dataset";
for (const transaction of app.transactions) {
    const li = createTransactionItem(transaction);
}
function createTransactionItem(transaction) {
    const li = document.createElement("li");
    // Add content to the li element based on the transaction
    li.textContent = `${transaction.date.toDateString()} - ${transaction.amount} - ${transaction.description}`;
    return li;
}
