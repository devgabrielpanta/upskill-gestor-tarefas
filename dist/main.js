import { TransactionList, } from "./schemas/transactionSchema.js";
import { AppTransactionForm } from "./components/transactionForm.js";
import { AppStakeholderForm } from "./components/stakeholderForm.js";
import { AppFeedbackAlert } from "./components/feedbackAlert.js";
import { StakeholderList, } from "./schemas/stakeholderSchema.js";
export let mounted = false;
// ##############################################################
//                  Shared Selectors and Instances
// ##############################################################
// Modal for adding transactions shared across the app
export const transactionsModal = document.getElementById("transactionsModal");
// Modal for deleting transactions shared across the app
export const deleteTransactionsModal = document.getElementById("deleteTransactionsModal");
// Transaction list instance shared across the app
export const transactionList = new TransactionList();
export const stakeholderModal = document.getElementById("stakeholderModal");
export const deleteStakeholderModal = document.getElementById("deleteStakeholderModal");
export const stakeholderList = new StakeholderList();
// Feedback alert instance shared across the app
export const feedbackAlert = new AppFeedbackAlert();
// ##############################################################
//                         Custom Elements
// ##############################################################
customElements.define("app-transaction-form", AppTransactionForm);
customElements.define("app-stakeholder-form", AppStakeholderForm);
// ##############################################################
//                       App Behaviour
// ##############################################################
// ########################################
//    Router
// ########################################
const navbar = document.getElementById("navbar");
const transactionsContainer = document.querySelector("#transactionsContainer");
const stakeholderContainer = document.querySelector("#stakeholderContainer");
if (navbar) {
    const navLinks = navbar.querySelectorAll("a");
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = link.getAttribute("href")?.substring(1);
            if (target === "home" ||
                target === "transactions" ||
                target === "stakeholders") {
                navLinks.forEach((lnk) => lnk.classList.remove("menu-active"));
                transactionsContainer.classList.add("hidden");
                stakeholderContainer.classList.add("hidden");
                switch (target) {
                    case "home":
                        break;
                    case "transactions":
                        transactionsContainer.classList.remove("hidden");
                        link.classList.add("menu-active");
                        break;
                    case "stakeholders":
                        stakeholderContainer.classList.remove("hidden");
                        link.classList.add("menu-active");
                        break;
                }
            }
        });
    });
}
// ########################################
//    Open Transaction Modal From Button
// ########################################
// Button to open the transaction modal
const btnAddTransaction = document.getElementById("btnAddTransaction");
if (btnAddTransaction) {
    btnAddTransaction.addEventListener("click", () => {
        if (transactionsModal) {
            transactionsModal.showModal();
        }
    });
}
// ########################################
//    Open Stakeholder Modal From Button
// ########################################
const btnAddStakeholder = document.getElementById("btnAddStakeholder");
if (btnAddStakeholder) {
    btnAddStakeholder.addEventListener("click", () => {
        if (stakeholderModal) {
            stakeholderModal.showModal();
        }
    });
}
// ########################################
//    Table Sorting
// ########################################
transactionList.table
    .querySelectorAll("button[data-sort]")
    .forEach((button) => {
    button.addEventListener("click", () => {
        const sortBy = button.getAttribute("data-sort");
        const currentOrder = button.getAttribute("data-order");
        const newOrder = currentOrder === "asc" ? "desc" : "asc";
        // Toggle the sorting order
        button.setAttribute("data-order", newOrder);
        transactionList.sortByField(sortBy, newOrder);
    });
});
// ##############################################################
//                       Data Mockup
// ##############################################################
const stakeholder1 = {
    id: new Date().getTime().toString(),
    name: "Client A",
    role: "customer",
    iconUrl: "src/assets/icons/user-icon.svg",
    active: true,
};
const stakeholder2 = {
    id: new Date().getTime().toString(),
    name: "Stationery Store",
    role: "supplier",
    iconUrl: "src/assets/icons/user-icon.svg",
    active: true,
};
stakeholderList.addStakeholder(stakeholder1);
stakeholderList.addStakeholder(stakeholder2);
const transaction1 = {
    id: new Date().getTime().toString(),
    date: new Date("2024-01-15"),
    amount: 500,
    description: "Freelance Project",
    type: "income",
    stakeholder: stakeholder1,
    filled: false,
};
const transaction2 = {
    id: new Date().getTime().toString(),
    date: new Date("2024-01-20"),
    amount: 150,
    description: "Office Supplies",
    type: "expense",
    stakeholder: stakeholder2,
    filled: false,
};
transactionList.addTransaction(transaction1);
transactionList.addTransaction(transaction2);
mounted = true;
