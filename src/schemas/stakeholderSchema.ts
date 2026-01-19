import { feedbackAlert } from "../main.js";

export type StakeholderActionType =
  | "create"
  | "edit"
  | "delete"
  | "view-transactions"
  | "add-transaction"
  | "toggle-active";

export interface StakeholderType {
  id: string;
  name: string;
  role: "customer" | "supplier";
  iconUrl: string;
  active: boolean;
}

export class StakeholderList {
  stakeholders: Stakeholder[] = [];
  container: HTMLDivElement = document.getElementById(
    "stakeholderContainer",
  ) as HTMLDivElement;

  addStakeholder(stakeholder: StakeholderType): void {
    const newStakeholder = new Stakeholder(
      stakeholder.id,
      stakeholder.name,
      stakeholder.role,
      stakeholder.iconUrl,
    );
    this.stakeholders.push(newStakeholder);
    this.container.appendChild(newStakeholder.cardElement.el);
    feedbackAlert.feedbackSuccess("Stakeholder adicionado com sucesso!");
  }

  updateStakeholder(stakeholder: StakeholderType): void {
    const index = this.stakeholders.findIndex((s) => s.id === stakeholder.id);
    if (index === -1) {
      feedbackAlert.feedbackError(
        "Stakeholder não encontrado para atualização.",
      );
      return;
    }
    const current = this.stakeholders[index];
    current.name = stakeholder.name;
    current.role = stakeholder.role;
    current.iconUrl = stakeholder.iconUrl;
    current.cardElement.update(stakeholder);

    feedbackAlert.feedbackSuccess("Stakeholder atualizado com sucesso!");
  }

  deleteStakeholder(stakeholder: StakeholderType): void {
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

export class Stakeholder implements StakeholderType {
  id: string;
  name: string;
  role: "customer" | "supplier";
  iconUrl: string;
  active: boolean = true;
  cardElement: StakeholderCard;

  constructor(
    id: string,
    name: string,
    role: "customer" | "supplier",
    iconUrl: string,
  ) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.iconUrl = iconUrl;
    this.cardElement = new StakeholderCard(this);
    this.bindEvents();
  }

  bindEvents(): void {
    const buttons = this.cardElement.el.querySelectorAll("button[data-action]");
    buttons.forEach((button) => {
      button.addEventListener("click", (event) => {
        const action = (event.currentTarget as HTMLButtonElement).dataset
          .action as StakeholderActionType;
        switch (action) {
          case "edit":
            this.startEditOrDelete(false);
            break;
          case "delete":
            this.startEditOrDelete(true);
            break;
          case "add-transaction":
            const addTransactionEvent = new CustomEvent(
              "addTransactionForStakeholder",
              {
                detail: { stakeholder: this },
              },
            );
            document.dispatchEvent(addTransactionEvent);
            break;
          case "view-transactions":
            // Handle view transactions action
            break;
        }
      });
    });

    const toggle = this.cardElement.el.querySelector(
      "input[data-action='toggle-active']",
    );
    toggle?.addEventListener("change", () => {
      this.active = !this.active;
      this.cardElement.update({ active: this.active });
    });
  }

  startEditOrDelete(deleting: boolean = false): void {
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
  private data: StakeholderType;
  public el!: HTMLDivElement;

  /* ==========================
   * DOM REFERENCES
   * ========================== */

  private title!: HTMLHeadingElement;
  private iconImg!: HTMLImageElement;
  private dropdownWrapper!: HTMLDivElement;
  private btnAddTransaction!: HTMLButtonElement;

  constructor(data: StakeholderType) {
    this.data = data;
    this.el = this.render();
  }

  /* ==========================
   * PUBLIC API
   * ========================== */

  public render(): HTMLDivElement {
    this.el = document.createElement("div");
    this.el.className =
      "relative card card-xs bg-primary-content p-3 shadow-md flex justify-center items-center gap-2 max-w-30";

    this.el.append(
      this.createToogle(),
      this.createDropdown(),
      this.createFigure(),
      this.createBody(),
    );

    this.updateDOM();
    return this.el;
  }

  /**
   * Atualiza os dados internos e reflete no DOM
   * Use após CREATE / UPDATE
   */
  public update(data: Partial<StakeholderType>) {
    this.data = { ...this.data, ...data };
    this.updateDOM();
  }

  /**
   * Remove o card do DOM
   * Use após DELETE
   */
  public destroy() {
    this.el.remove();
  }

  /* ==========================
   * DOM UPDATE
   * ========================== */

  private updateDOM() {
    this.title.textContent = this.data.name;
    this.iconImg.src = this.data.iconUrl;
    this.iconImg.alt = `${this.data.name} icon`;

    if (this.data.active) {
      this.el.classList.remove("bg-base-300");
      this.el.classList.add("bg-primary-content");
      this.el.classList.remove("opacity-50");
      this.el.classList.add("opacity-100");
    } else {
      this.el.classList.remove("bg-primary-content");
      this.el.classList.add("bg-base-300");
      this.el.classList.remove("opacity-100");
      this.el.classList.add("opacity-50");
    }
  }

  /* ==========================
   * ELEMENT CREATORS
   * ========================== */

  private createDropdown(): HTMLDivElement {
    this.dropdownWrapper = document.createElement("div");
    this.dropdownWrapper.className = "dropdown absolute top-1 right-1";

    this.dropdownWrapper.innerHTML = /*html*/ `
      <div tabindex="0" role="button" class="btn btn-xs btn-ghost btn-square">
        <img class="w-4 h-4" src="src/assets/icons/menuOptionsIcon.svg" alt="Menu"/>
      </div>
      <ul tabindex="-1" class="dropdown-content menu bg-base-100 rounded-box z-20 w-36 p-2 shadow-sm">
        <li><button data-action="edit">Editar</button></li>
        <li><button data-action="delete">Excluir</button></li>
        <li><button data-action="view-transactions">Ver transações</button></li>
      </ul>
    `;

    return this.dropdownWrapper;
  }

  private createFigure(): HTMLElement {
    const figure = document.createElement("figure");
    figure.className = "mt-4 flex justify-center items-center";

    this.iconImg = document.createElement("img");
    this.iconImg.className = "w-10 h-10";

    figure.appendChild(this.iconImg);
    return figure;
  }

  private createBody(): HTMLDivElement {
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

  private createToogle(): HTMLInputElement {
    const toggle = document.createElement("input");
    const checked = this.data.active;
    toggle.type = "checkbox";
    toggle.className = `toggle toggle-sm absolute top-1 left-1 ${checked ? "toggle-success" : "toggle-neutral"}`;
    toggle.checked = checked;

    toggle.dataset.action = "toggle-active";
    return toggle;
  }
}
