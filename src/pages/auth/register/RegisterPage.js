import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

export function RegisterPage() {
    const navigate = useNavigation()

    return html`
        <div class="RegisterForm-InputContainer-First">
            <input type="text" placeholder="ایمیل یا شماره تلفن" />
        </div>
        <div class="RegisterForm-InputContainer-Second">
            <input type="text" placeholder="رمز عبور" />
        </div>
        <div class="RegisterForm-InputContainer-Third">
            <input type="email" placeholder="تایید رمز عبور" />
        </div>
        <div class="RegisterForm-ButtonContainer-sumbit">ایجاد حساب کاربری </div>

        <div class="RegisterForm-ButtonContainer-YessAcc">
            <div>حساب کاربری دارید؟</div>
            <div onclick=${() => navigate("/auth/login")}>ورود</div>
        </div>
    `
}