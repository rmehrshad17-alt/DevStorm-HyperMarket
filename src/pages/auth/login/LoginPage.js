
import { AuthLayout } from "../AuthLayout.js"

export function LoginPage() {
    return `
        <div class="LoginForm-InputContainer-First"></div>
        <div class="LoginForm-InputContainer-Second"></div>
        <div class="LoginForm-ButtonContainer-sumbit"></div>

        <div class="LoginForm-ButtonContainer-NoAcc">
            <div>حساب کاربری ندارید؟</div>
            <div onclick="${AuthLayout('register')}">ایجاد حساب</div>
        </div>
    `
}