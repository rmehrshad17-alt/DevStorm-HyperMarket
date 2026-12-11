
import { LoginPage } from "./login/LoginPage.js"
import { RegisterPage } from "./register/RegisterPage,js"



export function AuthLayout(AuthCurrent  = "login") {
    return `
        <main class="AuthPage">
            <div class="AuthContainer">
                <div class="AuthForm">
                    <div class="AuthForm-TitleContainer">
                        <div class="AuthForm-TitleLogo"></div>
                        <div class="AuthForm-TitleText">هایپر مارکت</div>
                    </div>

                    ${AuthCurrent === "login" ? LoginPage() : RegisterPage()}
                </div>

                <div class="AuthinImg">
                    <div class="AuthImg-Container"></div>
                </div>
            </div>
        </main>
    `
}