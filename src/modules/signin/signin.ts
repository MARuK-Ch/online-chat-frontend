import SigninFormService from "./services/sign-in-form.service"
import LocalStorageService from "../../shared/services/storage.service";
import UserApisService from "../users/service/users-api.service";
import ToastifyService from "../../shared/services/toaster.service";

const emailInput: HTMLInputElement | null = document.querySelector('#emailInput')
const passwordInput: HTMLInputElement | null = document.querySelector('#passwordInput')
const emailValidationFeedbackEl: HTMLDivElement | null = document.querySelector('#emailValidationFeedback')
const passwordValidationFeedbackEl: HTMLDivElement | null = document.querySelector('#passwordValidationFeedback')
const signInForm: HTMLFormElement | null = document.querySelector('#signInForm')

if (emailInput && passwordInput && signInForm && emailValidationFeedbackEl && passwordValidationFeedbackEl) {
    const toasterApiService = new ToastifyService(3000)
    const localStorageService = new LocalStorageService();
    const usersApiService = new UserApisService(toasterApiService)

    const signinFormService = new SigninFormService(signInForm, emailInput, passwordInput, emailValidationFeedbackEl, passwordValidationFeedbackEl, localStorageService, usersApiService)
    void signinFormService.addSubmitEvent()
    void signinFormService.addEmailKeyUpEvent()
    void signinFormService.passwordEmailKeyUpEvent()
}