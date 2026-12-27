import { Footer, Header, ProductCard, ProductsCarousel, basket } from "../../components/index.js";
import { html } from "../../package/events/index.js";
import { useNavigation } from "../../package/router/router.js";

const productsPromise = import("../../mock/products/products.json", { with: { type: "json" } })
    .then((m) => m.default);

const categoryLabels = { superMarket:"سوپر مارکت", cosmetic:"آرایشی و بهداشتی", nuts:"آجیل و خشکبار", proteinProducts:"مواد پروتئینی", fruitsVegetables:"میوه و سبزیجات", Stationery:"لوازم تحریر", tobaccoProducts:"دخانیات" };
const fa = (n) => Number(n||0).toLocaleString("fa-IR");
const carouselTitles = {
    superMarket: { title: "تازه‌ترین‌های سوپرمارکت", PdTitle: "سوپر مارکت" },
    cosmetic: { title: "پرفروش‌ترین‌های آرایشی و بهداشتی", PdTitle: "آرایشی و بهداشتی" },
    nuts: { title: "تنقلات و خوراکی های خوشمزه", PdTitle: "تنقلات" },
    proteinProducts: { title: "تازه‌ترین‌های مواد پروتئینی", PdTitle: "مواد پروتئینی" },
    fruitsVegetables: { title: "تازه‌ترین‌های میوه و سبزیجات", PdTitle: "میوه و سبزیجات" },
    Stationery: { title: "پرفروش‌ترین‌های لوازم تحریر", PdTitle: "لوازم تحریر" },
    tobaccoProducts: { title: "تازه‌ترین‌های دخانیات", PdTitle: "دخانیات" },
};
const imgUrl = (p) => p?.img ? new URL(p.img, new URL("../../mock/products/products.json", import.meta.url)).href : "";

export async function ProductDetailPage({ category, productId } = {}){
  const data = await productsPromise.catch(()=>({}));
  let product=null, foundCategory=category, foundIndex=-1, idx=0;
  for(const [cat, items] of Object.entries(data)){
    for(const p of Object.values(items)){
      const key = String(p.id ?? p.name ?? idx);
      if(decodeURIComponent(productId||"")===key || String(idx)===String(productId)){ product=p; foundCategory=cat; foundIndex=idx; }
      idx++;
    }
  }
  if(!product){
  return html`${Header()}<main class="DetailPage"><p class="DetailPage-empty">محصول پیدا نشد.</p></main>${Footer()}`;
  }
  const navigate = useNavigation();
  let qty = 1;
  const addToBasket = () => {
    try{ basket({...product, category:foundCategory, count:qty}); }catch(e){ console.error(e); }
    window.dispatchEvent(new Event("basketchange"));
  };
  const itemCount = basket().reduce((t,i)=>t+Number(i.count||0),0);
  const related = Object.values(data[foundCategory]||{}).filter(p=>p!==product).slice(0,5);
  const hasDiscount = Number(product.discount)>0 || Number(product.discountedprice) < Number(product.realprice);
  const carouselInfo = carouselTitles[foundCategory] || { title: `محصولات مرتبط با ${categoryLabels[foundCategory] || foundCategory}`, PdTitle: categoryLabels[foundCategory] || foundCategory };

  return html`
    ${Header()}
    <main class="DetailPage" data-category="${foundCategory}" data-related="${related.map(p=>`${foundCategory}/${encodeURIComponent(p.id ?? p.name ?? "")}`).join(",")}">
      <section class="DetailPage-card">
        <div class="DetailPage-media"><img src="${imgUrl(product)}" alt="${product.name||""}"></div>
        <div class="DetailPage-info">
          <p class="DetailPage-category">${categoryLabels[foundCategory]||foundCategory}</p>
          <h1>${product.name||"نام محصول"}</h1>
          <p class="DetailPage-price">
            ${hasDiscount?`<del>${fa(product.realprice)} تومان</del>`:""}
            <strong>${fa(product.discountedprice ?? product.realprice)} تومان</strong>
          </p>
          <p class="DetailPage-desc">${product.description||product.desc||"توضیحات این محصول به‌زودی اضافه می‌شود."}</p>
          <div class="DetailPage-qty">
            <button type="button" class="DetailPage-qtyBtn" data-action="dec" aria-label="کم کردن">−</button>
            <span class="DetailPage-qtyValue">۱</span>
            <button type="button" class="DetailPage-qtyBtn" data-action="inc" aria-label="زیاد کردن">+</button>
          </div>
          <div class="DetailPage-actions">
            <button type="button" class="DetailPage-btn DetailPage-btn--buy" onclick=${()=>{addToBasket(); navigate("/basket");}}>همین الان بخرید</button>
            <button type="button" class="DetailPage-btn DetailPage-btn--add" onclick=${()=>addToBasket()}>افزودن به سبد خرید</button>
          </div>
        </div>
      </section>
      ${related.length ? ProductsCarousel({
          id: "product-detail-related",
          title: carouselInfo.title,
          PdTitle: carouselInfo.PdTitle,
          products: related.map(p => ({ ...p, category: foundCategory, image: imgUrl(p) })),
      }) : ""}
      
    </main>
    <button type="button" class="smart-basket${itemCount>0?" is-visible":""}" aria-label="مشاهده سبد خرید" onclick=${()=>navigate("/basket")}><span>مشاهده سبد خرید</span><span class="smart-basket-count">${itemCount}</span></button>
    ${Footer()}
  `;
}

export function initProductDetailEffects(){
  const root=document.querySelector(".DetailPage"); if(!root) return;
  const val=root.querySelector(".DetailPage-qtyValue"); let qty=1;
  root.querySelectorAll(".DetailPage-qtyBtn").forEach(b=>b.addEventListener("click",()=>{
    qty = Math.max(1, qty + (b.dataset.action==="inc"?1:-1));
    val.textContent = qty.toLocaleString("fa-IR");
  }));
  const onBasket=()=>{ const c=basket().reduce((t,i)=>t+Number(i.count||0),0);
    document.querySelectorAll(".smart-basket").forEach(el=>{el.classList.toggle("is-visible",c>0); const s=el.querySelector(".smart-basket-count"); if(s)s.textContent=c;}); };
  const navigate = useNavigation();
  const relatedPaths = (root.dataset.related || "").split(",").filter(Boolean);
  root.querySelectorAll(".product-slider .product-card").forEach((card, i) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("button, a, input")) return;
      if (relatedPaths[i]) navigate(`/product/${relatedPaths[i]}`);
    });
  });
  window.addEventListener("basketchange", onBasket);
}