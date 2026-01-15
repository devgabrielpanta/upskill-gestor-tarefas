import { App, Transaction, Stakeholder } from "../schemas/schema";
export const app = new App();
// Customers
const upskill = new Stakeholder("UPSILL", "customer");
const paciente1 = new Stakeholder("Paciente 1", "customer");
const paciente2 = new Stakeholder("Paciente 2", "customer");
app.addStakeholder(upskill);
app.addStakeholder(paciente1);
app.addStakeholder(paciente2);
// Suppliers
const meo = new Stakeholder("MEO", "supplier");
const edp = new Stakeholder("EDP", "supplier");
const galp = new Stakeholder("GALP", "supplier");
app.addStakeholder(meo);
app.addStakeholder(edp);
app.addStakeholder(galp);
// #################################################################
//                          TRANSACTIONS
// #################################################################
// ################################
//         Incomes
// ################################
// UPSKILL
app.addTransaction(new Transaction(new Date("2025-01-10"), 1000, "Universidade de Lisboa - Módulo 2", "income", upskill));
app.addTransaction(new Transaction(new Date("2025-02-10"), 1000, "Universidade de Lisboa - Módulo 3", "income", upskill));
app.addTransaction(new Transaction(new Date("2025-03-10"), 1000, "Universidade de Lisboa - Módulo 4", "income", upskill));
// PACIENTE 1
app.addTransaction(new Transaction(new Date("2025-01-09"), 50, "Sessão de Terapia", "income", paciente1));
// PACIENTE 2
app.addTransaction(new Transaction(new Date("2025-01-09"), 50, "Sessão de Terapia", "income", paciente2));
// ################################
//         Expenses
// ################################
// MEO
app.addTransaction(new Transaction(new Date("2025-01-05"), 30, "Fatura MEO - Janeiro", "expense", meo));
app.addTransaction(new Transaction(new Date("2025-02-05"), 30, "Fatura MEO - Fevereiro", "expense", meo));
app.addTransaction(new Transaction(new Date("2025-03-05"), 30, "Fatura MEO - Março", "expense", meo));
// EDP
app.addTransaction(new Transaction(new Date("2025-01-05"), 30, "Fatura EDP - Janeiro", "expense", edp));
app.addTransaction(new Transaction(new Date("2025-02-05"), 30, "Fatura EDP - Fevereiro", "expense", edp));
app.addTransaction(new Transaction(new Date("2025-03-05"), 30, "Fatura EDP - Março", "expense", edp));
// GALP
app.addTransaction(new Transaction(new Date("2025-01-05"), 30, "Fatura GALP - Janeiro", "expense", galp));
app.addTransaction(new Transaction(new Date("2025-02-05"), 30, "Fatura GALP - Fevereiro", "expense", galp));
app.addTransaction(new Transaction(new Date("2025-03-05"), 30, "Fatura GALP - Março", "expense", galp));
