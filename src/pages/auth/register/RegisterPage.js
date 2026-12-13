import { html } from "../../../package/events/index.js"
import { useNavigation } from "../../../package/router/router.js"

export function RegisterPage() {
    const navigate = useNavigation()

    return html`
        <div class="RegisterForm-InputContainer-First"></div>
        <div class="RegisterForm-InputContainer-Second"></div>
        <div class="RegisterForm-InputContainer-Third"></div>
        <div class="RegisterForm-ButtonContainer-sumbit"></div>

        <div class="RegisterForm-ButtonContainer-YessAcc">
            <div>حساب کاربری دارید؟</div>
            <button type="button" onclick=${() => navigate("/auth/login")}>ورود</button>
        </div>
    `
}