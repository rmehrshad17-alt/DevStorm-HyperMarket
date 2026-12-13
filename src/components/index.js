import { Footer } from "./Footer/Footer.js";
import { Header } from "./Header/Header.js";
import { html } from "../package/events";

export function LandingPage(){
    return`
        ${Header()}
        <main style="min-height:70vh">
        
        </main>
        ${Footer()}
    `
}