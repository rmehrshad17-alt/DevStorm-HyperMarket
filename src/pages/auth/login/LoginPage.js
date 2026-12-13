import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

export function LoginPage() {
    const navigate = useNavigation()

    return html`
        <div class="LoginForm-InputContainer-First">
            <input type="text" placeholder="ایمیل یا شماره تلفن" />
        </div>
        <div class="LoginForm-InputContainer-Second">
            <input type="password" placeholder="رمز عبور" />
        </div>
        <div class="LoginForm-ButtonContainer-sumbit">ورود به حساب کاربری </div>

        <div class="LoginForm-ButtonContainer-NoAcc">
            <div>حساب کاربری ندارید؟</div>
            <div onclick=${() => navigate("/auth/register")}>ایجاد حساب</div>
        </div>
    `
}