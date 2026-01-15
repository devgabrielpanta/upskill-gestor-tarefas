export class StakeholderList {
    constructor() {
        this.stakeholders = [];
        this.container = document.getElementById("stakeholderContainer");
    }
    addStakeholder(stakeholder) {
        const newStakeholder = new Stakeholder(stakeholder.id, stakeholder.name, stakeholder.role, stakeholder.iconUrl);
        this.stakeholders.push(newStakeholder);
        this.container.appendChild(newStakeholder.cardElement);
    }
}
class Stakeholder {
    constructor(id, name, role, iconUrl) {
        this.id = id;
        this.name = name;
        this.role = role;
        this.iconUrl = iconUrl;
        this.cardElement = this.createStakeholderElement();
    }
    createStakeholderElement() {
        const div = document.createElement("div");
        div.className = "flex flex-col justify-center items-center p-2 border-b border-base-300";
        const img = document.createElement("img");
        img.src = this.iconUrl;
        img.alt = `${this.name} icon`;
        img.className = "w-6 h-6 mr-2";
        const span = document.createElement("span");
        span.className = "text-sm font-light";
        span.textContent = this.name;
        div.appendChild(img);
        div.appendChild(span);
        return div;
    }
}
