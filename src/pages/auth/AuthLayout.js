import { LoginPage } from "./login/LoginPage.js"
import { RegisterPage } from "./register/RegisterPage.js"
import { useNavigation } from "../../package/router/router.js"
import { html } from "../../package/events/index.js"

export function AuthLayout(AuthCurrent = "login") {

    const navigate = useNavigation()

    return html`
        <main class="AuthPage">
            <div class="AuthContainer">
                <div class="AuthForm">
                    <div onclick=${() => navigate("/")} class="AuthForm-TitleContainer">
                        <div class="AuthForm-TitleLogo"></div>
                        <div class="AuthForm-TitleText">هایپر مارکت</div>
                    </div>

                    ${AuthCurrent === "login" ? LoginPage() : RegisterPage()}
                </div>

                <div class="AuthImg">
                    <div class="AuthImg-Container"></div>
                </div>
            </div>
        </main>
    `
}