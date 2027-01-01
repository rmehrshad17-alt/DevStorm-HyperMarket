const brandsByKind = {
    superMarket: ["کاله", "میهن", "گلستان", "یک‌ویک"],
    cosmetic: ["سینره", "لافارر", "مای", "هیدرودرم"],
    nuts: ["مزمز", "تردک", "خشکبار آریا", "آجیل‌چی"],
    proteinProducts: ["گوشتیران", "آوا پروتئین", "سولیکو", "پروتئین‌پلاس"],
    fruitsVegetables: ["باغ‌بهشت", "سبزینه", "تازه‌چین", "گلخانه‌نو"],
    Stationery: ["پاپکو", "پنتر", "سی‌کلاس", "فابر-کاستل"],
    tobaccoProducts: ["بهمن", "تیر", "مارلبرو", "وینستون"],
};

const categoryRules = {
    cosmetic: [[/شامپو|نرم.?کننده|ماسک مو|سرم مو/, "مراقبت مو"], [/کرم|ضد.?آفتاب|مرطوب.?کننده/, "مراقبت پوست"], [/عطر|ادکلن|اسپری/, "عطر و خوشبوکننده"]],
    nuts: [[/پسته|بادام|فندق|گردو/, "آجیل"], [/کشمش|خرما|توت|انجیر/, "خشکبار"], [/تخمه|چیپس|پفک/, "تنقلات"]],
    proteinProducts: [[/مرغ|جوجه|بوقلمون/, "گوشت سفید"], [/گوشت|استیک|چرخ.?کرده/, "گوشت قرمز"], [/سوسیس|کالباس|همبرگر/, "فرآورده پروتئینی"]],
    fruitsVegetables: [[/سیب|موز|پرتقال|انگور|هندوانه/, "میوه"], [/کاهو|خیار|گوجه|سبزی|کلم/, "سبزیجات"], [/قارچ|سیر|پیاز|سیب.?زمینی/, "صیفی‌جات"]],
    Stationery: [[/دفتر|کاغذ|دفترچه/, "کاغذ و دفتر"], [/خودکار|مداد|ماژیک|روان.?نویس/, "نوشت‌افزار"], [/پاک.?کن|تراش|خط.?کش|چسب/, "ابزار تحریر"]],
    tobaccoProducts: [[/سیگار|توتون/, "دخانیات"], [/فندک|کبریت/, "لوازم جانبی"]],
};

const categoryFallbacks = {
    superMarket: "سایر سوپرمارکتی",
    cosmetic: "سایر آرایشی و بهداشتی",
    nuts: "سایر آجیل و خشکبار",
    proteinProducts: "سایر مواد پروتئینی",
    fruitsVegetables: "سایر میوه و سبزیجات",
    Stationery: "سایر لوازم تحریر",
    tobaccoProducts: "سایر دخانیات",
};

export function normalizeBrandName(brand) {
    return String(brand || "").replace(/[\s‌]/g, "");
}

export function inferProductCategory(kind, product) {
    if (product.category) return product.category;
    const name = String(product.name || "");
    return categoryRules[kind]?.find(([pattern]) => pattern.test(name))?.[1] || categoryFallbacks[kind] || "سایر محصولات";
}

export function normalizeProduct(kind, product, index = 0) {
    const brands = brandsByKind[kind] || ["برند منتخب"];
    return {
        ...product,
        category: inferProductCategory(kind, product),
        brand: product.brand || brands[index % brands.length],
        productKind: kind,
    };
}

export function normalizeProductCatalog(catalog) {
    return Object.fromEntries(Object.entries(catalog).map(([kind, products]) => [
        kind,
        (Array.isArray(products) ? products : Object.values(products || {}))
            .map((product, index) => normalizeProduct(kind, product, index)),
    ]));
}