import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

export function LoginPage() {
    const navigate = useNavigation()

    return html`
        <div class="LoginForm-InputContainer-First"></div>
        <div class="LoginForm-InputContainer-Second"></div>
        <div class="LoginForm-ButtonContainer-sumbit"></div>

        <div class="LoginForm-ButtonContainer-NoAcc">
            <div>حساب کاربری ندارید؟</div>
            <button type="button" onclick=${() => navigate("/auth/register")}>ایجاد حساب</button>
        </div>
    `
}