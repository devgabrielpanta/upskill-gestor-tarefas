import { feedbackAlert } from "../main.js";
export class StakeholderList {
    constructor() {
        this.stakeholders = [];
        this.container = document.getElementById("stakeholderContainer");
    }
    addStakeholder(stakeholder) {
        const newStakeholder = new Stakeholder(stakeholder.id, stakeholder.name, stakeholder.role, stakeholder.iconUrl);
        this.stakeholders.push(newStakeholder);
        this.container.appendChild(newStakeholder.cardElement.el);
        feedbackAlert.feedbackSuccess("Stakeholder adicionado com sucesso!");
    }
    updateStakeholder(stakeholder) {
        const index = this.stakeholders.findIndex((s) => s.id === stakeholder.id);
        if (index === -1) {
            feedbackAlert.feedbackError("Stakeholder não encontrado para atualização.");
            return;
        }
        const current = this.stakeholders[index];
        current.name = stakeholder.name;
        current.role = stakeholder.role;
        current.iconUrl = stakeholder.iconUrl;
        current.cardElement.update(stakeholder);
        feedbackAlert.feedbackSuccess("Stakeholder atualizado com sucesso!");
    }
    deleteStakeholder(stakeholder) {
        const index = this.stakeholders.findIndex((s) => s.id === stakeholder.id);
        if (index === -1) {
            feedbackAlert.feedbackError("Stakeholder não encontrado para exclusão.");
            return;
        }
        const current = this.stakeholders[index + 1];
        this.stakeholders.splice(index + 1, 1);
        current.cardElement.destroy();
        feedbackAlert.feedbackSuccess("Stakeholder excluído com sucesso!");
    }
}
export class Stakeholder {
    constructor(id, name, role, iconUrl) {
        this.id = id;
        this.name = name;
        this.role = role;
        this.iconUrl = iconUrl;
        this.cardElement = new StakeholderCard(this);
        this.bindEvents();
    }
    bindEvents() {
        const buttons = this.cardElement.el.querySelectorAll("button[data-action]");
        buttons.forEach((button) => {
            button.addEventListener("click", (event) => {
                const action = event.currentTarget.dataset
                    .action;
                switch (action) {
                    case "edit":
                        this.startEditOrDelete(false);
                        break;
                    case "delete":
                        this.startEditOrDelete(true);
                        break;
                    case "view-transactions":
                        // Handle view transactions action
                        break;
                    case "add-transaction":
                        // Handle add transaction action
                        break;
                }
            });
        });
    }
    startEditOrDelete(deleting = false) {
        const edit = new CustomEvent("editStakeholder", {
            detail: { stakeholder: this },
        });
        document.dispatchEvent(edit);
        if (deleting) {
            const deleteEvent = new CustomEvent("deleteStakeholder", {});
            document.dispatchEvent(deleteEvent);
        }
    }
}
class StakeholderCard {
    constructor(data) {
        this.data = data;
        this.el = this.render();
    }
    /* ==========================
     * PUBLIC API
     * ========================== */
    render() {
        this.el = document.createElement("div");
        this.el.className =
            "relative card card-xs bg-base-300 p-3 shadow-md flex justify-center items-center gap-2 max-w-30";
        this.el.dataset.id = this.data.id;
        this.el.append(this.createDropdown(), this.createFigure(), this.createBody());
        this.updateDOM();
        return this.el;
    }
    /**
     * Atualiza os dados internos e reflete no DOM
     * Use após CREATE / UPDATE
     */
    update(data) {
        this.data = { ...this.data, ...data };
        this.updateDOM();
    }
    /**
     * Remove o card do DOM
     * Use após DELETE
     */
    destroy() {
        this.el.remove();
    }
    /* ==========================
     * DOM UPDATE
     * ========================== */
    updateDOM() {
        this.title.textContent = this.data.name;
        this.iconImg.src = this.data.iconUrl;
        this.iconImg.alt = `${this.data.name} icon`;
    }
    /* ==========================
     * ELEMENT CREATORS
     * ========================== */
    createDropdown() {
        this.dropdownWrapper = document.createElement("div");
        this.dropdownWrapper.className = "dropdown absolute top-1 right-1";
        this.dropdownWrapper.innerHTML = /*html*/ `
      <div tabindex="0" role="button" class="btn btn-xs btn-ghost btn-square">
        <img class="w-4 h-4" src="src/assets/icons/menuOptionsIcon.svg" alt="Menu"/>
      </div>
      <ul tabindex="-1" class="dropdown-content menu bg-base-100 rounded-box z-1 w-36 p-2 shadow-sm">
        <li><button data-action="edit">Editar</button></li>
        <li><button data-action="delete">Excluir</button></li>
        <li><button data-action="view-transactions">Ver transações</button></li>
      </ul>
    `;
        return this.dropdownWrapper;
    }
    createFigure() {
        const figure = document.createElement("figure");
        this.iconImg = document.createElement("img");
        this.iconImg.className = "w-10 h-10";
        figure.appendChild(this.iconImg);
        return figure;
    }
    createBody() {
        const body = document.createElement("div");
        body.className = "card-body p-0";
        this.title = document.createElement("h3");
        this.title.className = "card-title line-clamp-1 text-center";
        this.btnAddTransaction = document.createElement("button");
        this.btnAddTransaction.className = "btn btn-sm btn-primary mt-2";
        this.btnAddTransaction.dataset.action = "add-transaction";
        this.btnAddTransaction.textContent = "+ Transação";
        body.append(this.title, this.btnAddTransaction);
        return body;
    }
}
