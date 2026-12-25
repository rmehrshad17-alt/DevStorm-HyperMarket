import { ProductsCarousel } from "../../components/UI/ProductsCarousel/ProductsCarousel.js";
import { Header , Footer , MainSlider, useMainSliderEffects, PromotionalImages } from "../../components/index.js";

export async function LandingPage(){
    const bannerResource = await fetch("/src/mock/BannerSlider.json");
    const Banners = await bannerResource.json();

    const ProductsResource = await fetch("/src/mock/products/products.json");
    const products = await ProductsResource.json(); 

    return`
        ${Header()}
        <main style="min-height:100vh; display:flex; flex-direction:column; gap:70px">
            ${MainSlider(Banners)}
            ${ProductsCarousel({
                id: "offer-slider",
                title: "تخفیف‌های شگفت‌انگیز",
                products: products.superMarket,  
                bgColor:'red',
                txColor:'white',
            })}
            ${ProductsCarousel({
                id:"snacks",
                title:"تنقلات و خوراکی های خوشمزه",
                products: products.superMarket,
            })}
            ${ProductsCarousel({
                id:"drinks",
                title: "انواع نوشیدنی های مختلف",
                products: products.superMarket,
            })}
            ${PromotionalImages({rowId:'row01',data:'Rectangle6.png'})}
            ${ProductsCarousel({
                id:"makeUp-slider",
                title:"انواع محصولات آرایشی و بهداشتی و مراقبت از بدن",
                products: products.cosmetic,
            })}
            ${PromotionalImages({rowId:'row02',data:'Frame10.png'})}
            ${ProductsCarousel({
                id:"fuits",
                title: "میوه و سبزیجات",
                products: products.fruitsVegetables,
            })}
            ${ProductsCarousel({
                id:"nut",
                title: "آجیل و خشکبارها",
                products: products.nuts,
            })}
            ${PromotionalImages({rowId:'row03',data:'Rectangle5.png'})}
        </main>
        ${Footer()}
    `
}
export function initLandingPageEffects(){
    useMainSliderEffects();
}