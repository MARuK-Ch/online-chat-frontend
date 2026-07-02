import {AxiosError} from "axios";
import {UsersApiServiceInterface} from "../../users/service/users-api.types";

export default class SignUpFormService {
    constructor(
        private signUpForm: HTMLFormElement,
        private emailInput: HTMLInputElement,
        private fullnameInput: HTMLInputElement,
        private passwordInput: HTMLInputElement,
        private confirmPasswordInput: HTMLInputElement,
        private fullnameValidationFeedbackEl: HTMLDivElement,
        private emailValidationFeedbackEl: HTMLDivElement,
        private passwordValidationFeedbackEl: HTMLDivElement,
        private confirmPasswordValidationFeedbackEl: HTMLDivElement,
        private usersApiService: UsersApiServiceInterface,
    ) {}

    async addSubmitEvent() {
        this.signUpForm?.addEventListener('submit', async (e)=>{
            e.preventDefault();
            void this.register();

        })
    }

    async addEmailKeyUpEvent() {
        this.emailInput?.addEventListener('keyup', async (e)=>{
            this.hideEmailValidationError()
        })
    }

    async passwordEmailKeyUpEvent() {
        this.passwordInput?.addEventListener('keyup', async (e)=>{
            this.hidePasswordValidationError()
        })
    }

    async register() {
        try {
            let hasErrors = false;
            const fullname = this.fullnameInput.value.trim();
            const email = this.emailInput.value.trim();
            const password = this.passwordInput.value.trim();
            const confirmPassword = this.confirmPasswordInput.value.trim();

            if(!fullname) {
                this.showEmailValidationError()
                hasErrors = true
            }

            if(!email) {
                this.showEmailValidationError()
                hasErrors = true
            }

            if(!password) {
                this.showPasswordValidationError()
                hasErrors = true
            }

            if(!confirmPassword) {
                this.showPasswordValidationError()
                hasErrors = true
            }

            const data = await this.usersApiService.login(email, password);
        }
        catch(error: Error | unknown) {
            console.log(error)
        }
    }

    private showEmailValidationError() {
        this.emailInput.classList.add("is-invalid");
        this.emailValidationFeedbackEl.innerHTML = "Please enter valid email address";
    }

    private showPasswordValidationError() {
        this.passwordInput.classList.add("is-invalid");
        this.passwordValidationFeedbackEl.innerHTML = "Please enter  password";
    }

    private hideEmailValidationError() {
        this.emailInput.classList.remove("is-invalid");
        this.emailValidationFeedbackEl.innerHTML = "";
    }

    private hidePasswordValidationError() {
        this.passwordInput.classList.remove("is-invalid");
        this.passwordValidationFeedbackEl.innerHTML = "";
    }
}