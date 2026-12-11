import { AuthLayout } from "../AuthLayout.js"

export function RegisterPage() {
    return `
        <div class="RegisterForm-InputContainer-First"></div>
        <div class="RegisterForm-InputContainer-Second"></div>
        <div class="RegisterForm-InputContainer-Third"></div>
        <div class="RegisterForm-ButtonContainer-sumbit"></div>

        <div class="RegisterForm-ButtonContainer-YessAcc">
            <div>حساب کاربری دارید؟</div>
            <div onclick="${AuthLayout('login')}">ورود</div>
        </div>
    `
}