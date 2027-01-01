import { BrandCategory } from "../../components/UI/BrandCategory/BrandCategory.js";
import { ProductsCarousel } from "../../components/UI/ProductsCarousel/ProductsCarousel.js";
import { Header , Footer , MainSlider, useMainSliderEffects, PromotionalImages } from "../../components/index.js";

export async function LandingPage(){
    const bannerResource = await fetch("/src/mock/BannerSlider.json");
    const Banners = await bannerResource.json();

    const ProductsResource = await fetch("/src/mock/products/products.json");
    const products = await ProductsResource.json(); 

    const CategoryResource = await fetch("/src/mock/Categorys/Categorys.json");
    const Categories = await CategoryResource.json();


    return`
        ${Header()}
        <main style="min-height:100vh; display:flex; flex-flow:column; gap:20px">
            ${MainSlider(Banners)}
            ${BrandCategory({
                id:"categories",
                title:"دسته بندی برجسته محصولات",
                categorys: Categories.category,
                PdTitle:'دسته بندی'
            })}
            ${ProductsCarousel({
                id: "offer-slider",
                title: "تخفیف‌های شگفت‌انگیز",
                category: "superMarket",
                products: products.superMarket,  
                bgColor:'red',
                txColor:'white',
                PdTitle:'',
                image:''
            })}
            ${ProductsCarousel({
                id:"snacks",
                title:"تنقلات و خوراکی های خوشمزه",
                category: "proteinProducts",
                products: products.proteinProducts,
                PdTitle:"تنقلات",
            })}
            ${ProductsCarousel({
                id:"drinks",
                title: "انواع نوشیدنی های مختلف",
                category: "superMarket",
                products: products.superMarket,
                PdTitle:"نوشیدنی",
            })}
            ${PromotionalImages({rowId:'row01',data:'Rectangle6.png'})}
            ${ProductsCarousel({
                id:"makeUp-slider",
                title:"انواع محصولات آرایشی و بهداشتی و مراقبت از بدن",
                category: "cosmetic",
                products: products.cosmetic,
                PdTitle:"آرایشی و بهداشتی",
            })}
            ${PromotionalImages({rowId:'row02',data:'Frame10.png'})}
            ${ProductsCarousel({
                id:"fuits",
                title: "میوه و سبزیجات",
                category: "fruitsVegetables",
                products: products.fruitsVegetables,
                PdTitle:"میوه",
            })}
            ${ProductsCarousel({
                id:"nut",
                title: "آجیل و خشکبارها",
                category: "nuts",
                products: products.nuts,
                PdTitle:"آجیل",
            })}
            ${BrandCategory({
                id:"brand",
                title:"برند های معتبر و مختلف",
                categorys: Categories.brand,
                PdTitle:'برندها',
                shape: 'rectangle',
            })}
            ${PromotionalImages({rowId:'row03',data:'Rectangle5.png'})}
        </main>
        ${Footer()}
    `
}
export function initLandingPageEffects(){
    useMainSliderEffects();
}