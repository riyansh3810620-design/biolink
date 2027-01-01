const LINKS = [
  {
    label: "Join Telegram Group - Guides & Resources",
    url: "https://t.me/+f1HG_Sojl8Y4NDZl",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`
  },
  {
    label: "Book Review Service",
    url: "https://bookreview.ai.studio/",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/></svg>`
  },
  {
    label: "KDP Keyword Tool",
    url: "https://amazonkdpkeyword.ai.studio/",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`
  },
  {
    label: "Amazon KDP Account Safety Guide",
    url: "https://raushan32.gumroad.com/l/AmazonKDPAccountSafetyGuide",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/></svg>`
  },
  {
    label: "1000 AI Coloring Prompts",
    url: "https://superprofile.bio/vp/create-1000-amazing-coloring-page-designs-with-ai-",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>`
  }
];

const PRODUCTS = [
  {
    title: "100 KDP Full-Wrap Cover Design Prompts – Front, Spine & Back",
    originalPrice: "$12.99",
    price: "$4.99",
    image: "images/product-7.jpg",
    url: "https://raushan32.gumroad.com/l/100KDPFull-WrapCoverDesignPrompts"
  },
  {
    title: "1,000 Jungle Animals Coloring Prompts – Black & White + Full-Color Reference",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "images/product-1.jpg",
    url: "https://raushan32.gumroad.com/l/1000JungleAnimalsColoringPrompts"
  },
  {
    title: "1,000 Cute Baby Animals AI Coloring Book Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "images/product-2.jpg",
    url: "https://raushan32.gumroad.com/l/1000CuteBabyAnimalsAIColoringBookPrompts"
  },
  {
    title: "1000+ high-demand low-competition Amazon KDP niche ideas",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "images/product-3.jpg",
    url: "https://raushan32.gumroad.com/l/1000KDPNicheIdeas"
  },
  {
    title: "Create 1000 Amazing Coloring Page Designs with AI",
    originalPrice: "$19.99",
    price: "$9.99",
    image: "images/product-4.jpg",
    url: "https://raushan32.gumroad.com/l/500-ai-coloring-prompts"
  },
  {
    title: "1000 Kawaii Everyday and Objects Coloring Page Prompts – 2000 AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/tw2kaf3g2463xp62ij2diywcktmw",
    url: "https://raushan32.gumroad.com/l/1000KawaiiEverydayandObjectsColoringPagePrompts"
  },
  {
    title: "1000 Kawaii Desserts Coloring Page Prompts – 2000 AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/d6dtrltvewby8myqe9ceopou4g0j",
    url: "https://raushan32.gumroad.com/l/1000KawaiiDessertsColoringPagePrompts"
  },
  {
    title: "1000 Kawaii Christmas Coloring Page Prompts – 2000 AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/hysgs7uy90395koh9urhlsaxcow5",
    url: "https://raushan32.gumroad.com/l/1000KawaiiChristmasColoringPagePrompts"
  },
  {
    title: "1000 Kawaii Animals Coloring Page Prompts – 2000 AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/nf0zojyjv3f4gahveyicjklexa1j",
    url: "https://raushan32.gumroad.com/l/1000KawaiiAnimalsColoringPagePrompts2000AIPrompts"
  },
  {
    title: "1000 Kawaii Food Coloring Page Prompts – 2000 AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/3e1z4fa03v8qks9i2lpzao9ejmyy",
    url: "https://raushan32.gumroad.com/l/1000KawaiiFoodColoringPagePrompts2000AIPrompts"
  },
  {
    title: "1,000 Look, Learn & Color AI Prompts – Ultimate Children's Coloring Book Creation Bundle",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/3yn309ia1snuxl8r5dapjzg7g60e",
    url: "https://raushan32.gumroad.com/l/1000LookLearnColorAIPrompts"
  },
  {
    title: "1,000 Cute Baby Characters Coloring Page Prompts – 2,000 Copy-Ready AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/6w256ml4j80iguicizp9zkpur6q1",
    url: "https://raushan32.gumroad.com/l/1000CuteBabyCharactersColoringPagePrompts"
  },
  {
    title: "1,000 Birds of the World Coloring Page Prompts – 2,000 Copy-Ready AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/i5vvsl5v3edvd7azi1mvryxyaken",
    url: "https://raushan32.gumroad.com/l/1000BirdsoftheWorldColoringPagePrompts"
  },
  {
    title: "1,000 Butterflies & Insects Coloring Page Prompts – 2,000 Copy-Ready AI Prompts",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "https://public-files.gumroad.com/mr5l27a6e9nx7iybq0auulritqrg",
    url: "https://raushan32.gumroad.com/l/1000ButterfliesInsectsColoringPagePrompts"
  },
  {
    title: "1000 Triceratops World Coloring Page Prompts – 1000 AI Prompts (500 B&W + 500 Colored)",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "images/product-5.jpg",
    url: "https://raushan32.gumroad.com/" // TODO: replace with direct product URL
  },
  {
    title: "T-Rex Adventures Coloring Page Prompts – 1000 AI Prompts (500 B&W + 500 Colored)",
    originalPrice: "$9.99",
    price: "$2.99",
    image: "images/product-6.jpg",
    url: "https://raushan32.gumroad.com/" // TODO: replace with direct product URL
  }
];

const ARROW_ICON = `<svg class="link-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
const SMALL_ARROW_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

const linksContainer = document.getElementById("links-list");
const productsGrid = document.getElementById("products-grid");

function getDiscountPercent(originalPrice, discountPrice) {
  const original = parseFloat(String(originalPrice).replace(/[^0-9.]/g, ""));
  const discount = parseFloat(String(discountPrice).replace(/[^0-9.]/g, ""));
  if (!original || !discount || original <= discount) return 0;
  return Math.round(((original - discount) / original) * 100);
}

function renderLinks() {
  const fragment = document.createDocumentFragment();

  LINKS.forEach((item, index) => {
    const anchor = document.createElement("a");
    anchor.className = "link-card";
    anchor.style.animationDelay = `${index * 40}ms`;
    anchor.href = item.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    anchor.innerHTML = `
      <span class="link-icon" aria-hidden="true">${item.icon}</span>
      <span class="link-label"></span>
      ${ARROW_ICON}
    `;
    anchor.querySelector(".link-label").textContent = item.label;

    fragment.appendChild(anchor);
  });

  linksContainer.appendChild(fragment);
}

function renderProducts() {
  const fragment = document.createDocumentFragment();

  PRODUCTS.forEach((product, index) => {
    const card = document.createElement("a");
    card.className = "product-card";
    card.style.animationDelay = `${Math.min(index + 1, 5) * 35}ms`;
    card.href = product.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    const discountPercent = getDiscountPercent(product.originalPrice, product.price);
    const badgeHtml = discountPercent > 0
      ? `<span class="discount-badge">${discountPercent}% OFF</span>`
      : "";

    card.innerHTML = `
      <div class="product-thumb">
        ${badgeHtml}
        <img class="product-image" width="420" height="420" decoding="async" />
      </div>
      <div class="product-info">
        <h2 class="product-title"></h2>
        <div class="product-footer">
          <div class="price-group">
            <span class="product-price"></span>
            <s class="product-original-price"></s>
          </div>
          <span class="product-cta">View ${SMALL_ARROW_ICON}</span>
        </div>
      </div>
    `;

    const img = card.querySelector(".product-image");
    img.loading = index < 4 ? "eager" : "lazy";
    img.src = product.image;
    img.alt = product.title;

    card.querySelector(".product-title").textContent = product.title;
    card.querySelector(".product-price").textContent = product.price;
    card.querySelector(".product-original-price").textContent = product.originalPrice || "";

    fragment.appendChild(card);
  });

  productsGrid.appendChild(fragment);
}

renderLinks();
renderProducts();
