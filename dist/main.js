import { TransactionList, } from "./schemas/transactionSchema.js";
import { AppTransactionForm } from "./components/transactionForm.js";
import { AppStakeholderForm } from "./components/stakeholderForm.js";
import { AppFeedbackAlert } from "./components/feedbackAlert.js";
import { StakeholderList, } from "./schemas/stakeholderSchema.js";
export let mounted = false;
let currentRoute = "transactions";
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
export const transactionsContainer = document.querySelector("#transactionsContainer");
export const stakeholderContainer = document.querySelector("#stakeholderContainer");
if (navbar) {
    const navLinks = navbar.querySelectorAll("a");
    navLinks.forEach((link) => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const target = link.getAttribute("href")?.substring(1);
            if (target === "home" ||
                target === "transactions" ||
                target === "stakeholders") {
                currentRoute = target;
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
// ########################################
//    Search Bar
// ########################################
export const searchBar = document.getElementById("searchBar");
export const cleanSearch = document.getElementById("cleanSearch");
if (searchBar) {
    searchBar.addEventListener("input", () => {
        const query = searchBar.value.toLowerCase();
        if (query.length > 0) {
            cleanSearch.classList.remove("hidden");
        }
        else {
            cleanSearch.classList.add("hidden");
        }
        if (currentRoute === "transactions") {
            transactionList.filterByQuery(query);
        }
        else if (currentRoute === "stakeholders") {
            stakeholderList.filterByQuery(query);
        }
    });
}
if (cleanSearch) {
    cleanSearch.addEventListener("click", () => {
        searchBar.value = "";
        cleanSearch.classList.add("hidden");
        transactionList.filterByQuery("");
        stakeholderList.filterByQuery("");
    });
}
// ##############################################################
//                       Data Mockup
// ##############################################################
// Lista Mockada
const stakeholdersSample = [
    // --- CLIENTE (1) ---
    {
        id: (new Date().getTime() + 1).toString(),
        name: "FCUL",
        role: "customer",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    // --- FORNECEDORES SOLICITADOS (8) ---
    {
        id: (new Date().getTime() + 2).toString(),
        name: "Galp",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg", // Sugestão: diferenciar ícone
        active: true,
    },
    {
        id: (new Date().getTime() + 3).toString(),
        name: "MEO",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 4).toString(),
        name: "EDP",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 5).toString(),
        name: "Navegante",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 6).toString(),
        name: "Continente",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 7).toString(),
        name: "Pingo Doce",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 8).toString(),
        name: "Worten",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 9).toString(),
        name: "Zara",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    // --- FORNECEDORES EXTRA (12) ---
    {
        id: (new Date().getTime() + 10).toString(),
        name: "Vodafone",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 11).toString(),
        name: "Via Verde",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 12).toString(),
        name: "Uber",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 13).toString(),
        name: "CP - Comboios de Portugal",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 14).toString(),
        name: "NOS",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 15).toString(),
        name: "Amazon",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 16).toString(),
        name: "IKEA",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 17).toString(),
        name: "Fidelidade Seguros",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 18).toString(),
        name: "Booking.com",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 19).toString(),
        name: "FNAC",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 20).toString(),
        name: "Auchan",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
    {
        id: (new Date().getTime() + 21).toString(),
        name: "Leroy Merlin",
        role: "supplier",
        iconUrl: "src/assets/icons/user-icon.svg",
        active: true,
    },
];
stakeholdersSample.forEach((stakeholder) => {
    stakeholderList.addStakeholder(stakeholder);
});
// Base de tempo para gerar IDs únicos e datas
const baseTime = new Date().getTime();
stakeholdersSample.forEach((stakeholder, index) => {
    // Define se é receita ou despesa baseada na role
    const isIncome = stakeholder.role === "customer";
    // Gera 5 transações para cada stakeholder
    for (let i = 0; i < 5; i++) {
        // Lógica para variar as datas (ex: uma transação por mês ou a cada 10 dias)
        // Recua no tempo baseado na iteração 'i' (i * 15 dias atrás)
        const transactionDate = new Date();
        transactionDate.setDate(transactionDate.getDate() - (i * 15 + 2));
        // Lógica para variar valores (apenas para parecer real)
        // Se for Cliente (FCUL): entre 1000 e 5000
        // Se for Fornecedor: entre 20 e 200
        const randomFactor = Math.floor(Math.random() * 50);
        const amount = isIncome ? 1000 + randomFactor * 10 : 20 + randomFactor;
        // Descrições dinâmicas
        const description = isIncome
            ? `Pagamento Tranche #${5 - i} - Projeto`
            : `Compra/Serviço em ${stakeholder.name}`;
        const newTransaction = {
            // Cria um ID único combinando tempo + index do stakeholder + index da transação
            id: `${baseTime}-${index}-${i}`,
            date: transactionDate,
            amount: amount,
            description: description,
            type: isIncome ? "income" : "expense",
            stakeholder: stakeholder, // Referência direta ao objeto do array
            // Aleatoriza se já foi preenchido/conciliado ou não (opcional)
            filled: i > 1 ? true : false,
        };
        transactionList.addTransaction(newTransaction);
    }
});
export function setCurrentRoute(route) {
    if (navbar) {
        const navLinks = navbar.querySelectorAll("a");
        navLinks.forEach((link) => {
            const target = link.getAttribute("href")?.substring(1);
            if (target === route) {
                console.log("setting route to", route);
                link.classList.add("menu-active");
            }
            else {
                link.classList.remove("menu-active");
            }
        });
    }
}
transactionList.sortByField("date", "asc");
mounted = true;
setCurrentRoute("transactions");
