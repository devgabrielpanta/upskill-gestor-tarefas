import { mounted } from "../main.js";
let feedbackTimeout = null;
export class AppFeedbackAlert {
    constructor() {
        this.feedback = document.getElementById("feedbackAlert");
    }
    showFeedback() {
        this.feedback.classList.remove("hidden");
        if (feedbackTimeout) {
            clearTimeout(feedbackTimeout);
        }
        setTimeout(() => {
            this.feedback.classList.add("hidden");
            this.feedback.classList.remove("alert-success");
            this.feedback.classList.remove("alert-error");
        }, 4000);
    }
    feedbackSuccess(message) {
        if (!mounted)
            return;
        this.feedback.classList.add("alert-success");
        this.feedback.innerHTML = /*html*/ `
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>${message}</span>
    `;
        this.showFeedback();
    }
    feedbackError(message) {
        if (!mounted)
            return;
        this.feedback.classList.add("alert-error");
        this.feedback.innerHTML = /*html*/ `
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 shrink-0 stroke-current" fill="none" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <span>${message}</span>
    `;
        this.showFeedback();
    }
}
