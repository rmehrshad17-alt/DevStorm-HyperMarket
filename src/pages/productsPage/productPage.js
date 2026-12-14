import { Header, Footer, ProductCard } from "../../components/index.js";
import { html } from "../../package/events/index.js";
import { products } from "../mock/products.json";

export function ProductPage(productKind){
    return html`
        ${Header()}
        <main class="ProductPage">
            <div class="ProductPage-filters">
                <label>
                    <input type="checkbox" class="ProductPage-DiscountFilter">
                    محصولات تخفیف‌دار
                </label>
            </div>
            <div class="ProductPage-products">
                <p class="ProductPage-loading">در حال دریافت محصولات...</p>
            </div>
            <div class="ProductPage-pagination"></div>
        </main>
        ${Footer()}
    `
}

function ProductPageGenerator(productsData){
    const productFilter = productsFilters()
    productsData = ProductPageGeneratorFilters(productsData,productFilter)
    productsData.forEach( product => {
        ProductCard(product);
    });
}

function productsFilters(){
    const DiscountFiler = document.querySelector(".ProductPage-DiscountFilter")
    const productFilter = ""
    DiscountFiler.addEventListener("change",function(){
        if (this.checked){
            productFilter = "discount"
        }
        else{
            productFilter = ""
        }
    })
    return productFilter
}

function ProductPageGeneratorFilters(productsData,productFilter){

    switch(productFilter){

        case productFilter == "discount" :
            return productsData = productsData.filter((e)=> {e.discount > 0})
        default:
            return productsData
    }

}