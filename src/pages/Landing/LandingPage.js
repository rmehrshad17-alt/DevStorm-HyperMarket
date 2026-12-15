import { Header , Footer , MainSlider, useMainSliderEffects } from "../../components/index.js";

export async function LandingPage(){
    const bannerResource = await fetch("/src/mock/BannerSlider.json");
    const Banners = await bannerResource.json();
    return`
        ${Header()}
        <main style="min-height:100vh">
            ${MainSlider(Banners)}
        </main>
        ${Footer()}
    `
}
export function initLandingPageEffects(){
    useMainSliderEffects();
}