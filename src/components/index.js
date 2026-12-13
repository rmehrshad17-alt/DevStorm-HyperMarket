import { Footer } from "./Footer/Footer.js";
import { Header } from "./Header/Header.js";

export function LandingPage(){
    return`
        ${Header()}
        <main style="min-height:70vh">
        
        </main>
        ${Footer()}
    `
}