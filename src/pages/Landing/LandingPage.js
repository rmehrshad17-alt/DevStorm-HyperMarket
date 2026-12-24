// import { PromotionalImages } from "../../components/UI/BannersSlider/PromotionalImages.js";
import { Header , Footer , MainSlider, useMainSliderEffects, PromotionalImages } from "../../components/index.js";

export async function LandingPage(){
    const bannerResource = await fetch("/src/mock/BannerSlider.json");
    const Banners = await bannerResource.json();

    return`
        ${Header()}
        <main style="min-height:100vh; display:flex; flex-direction:column; gap:10px">
            ${MainSlider(Banners)}
            ${PromotionalImages({rowId:'row01',data:'MiniBanner.svg'})}
            ${PromotionalImages({rowId:'row02',data:'Rectangle2.svg'})}
        </main>
        ${Footer()}
    `
}
export function initLandingPageEffects(){
    useMainSliderEffects();
}