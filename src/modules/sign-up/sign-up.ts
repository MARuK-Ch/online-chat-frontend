import SignUpFormService from "./services/sign-up-form-sevice"
import UserApisService from "../users/service/users-api.service";
import ToastifyService from "../../shared/services/toaster.service";


const fullnameInput: HTMLInputElement | null = document.querySelector('#fullNameInput')
const emailInput: HTMLInputElement | null = document.querySelector('#emailInput')
const passwordInput: HTMLInputElement | null = document.querySelector('#passwordInput')
const confirmPasswordInput: HTMLInputElement | null = document.querySelector('#confirmPasswordInput')
const signUpForm: HTMLFormElement | null = document.querySelector('#signUpForm')
const fullnameValidationFeedback: HTMLDivElement | null = document.querySelector('#fullnameValidationFeedback')
const emailValidationFeedbackEl: HTMLDivElement | null = document.querySelector('#emailValidationFeedback')
const passwordValidationFeedbackEl: HTMLDivElement | null = document.querySelector('#passwordValidationFeedback')
const confirmPasswordValidationFeedback: HTMLDivElement | null = document.querySelector('#confirmPasswordValidationFeedback')



if (fullnameInput && emailInput && passwordInput && confirmPasswordInput && signUpForm && emailValidationFeedbackEl && passwordValidationFeedbackEl && fullnameValidationFeedback && confirmPasswordValidationFeedback) {
    const toasterApiService = new ToastifyService(3000)
    const usersApiService = new UserApisService(toasterApiService)

    const signUpFormService = new SignUpFormService(signUpForm, fullnameInput, emailInput, passwordInput, confirmPasswordInput, fullnameValidationFeedback, emailValidationFeedbackEl, passwordValidationFeedbackEl, confirmPasswordValidationFeedback, usersApiService)
    void signUpFormService.addSubmitEvent()
    void signUpFormService.addEmailKeyUpEvent()
    void signUpFormService.passwordEmailKeyUpEvent()
}