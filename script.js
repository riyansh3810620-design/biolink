const LINKS = [
  {
    label: "Telegram",
    url: "https://t.me/+f1HG_Sojl8Y4NDZl",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`
  }
];

const PRODUCTS = [
  {
    title: "1,000 Jungle Animals Coloring Prompts – Black & White + Full-Color Reference",
    price: "₹460.63",
    image: "images/product-1.jpg",
    url: "https://raushan32.gumroad.com/l/1000JungleAnimalsColoringPrompts"
  },
  {
    title: "1,000 Cute Baby Animals AI Coloring Book Prompts",
    price: "₹460.63+",
    image: "images/product-2.jpg",
    url: "https://raushan32.gumroad.com/l/1000CuteBabyAnimalsAIColoringBookPrompts"
  },
  {
    title: "1000+ high-demand low-competition Amazon KDP niche ideas",
    price: "₹92.31+",
    image: "images/product-3.jpg",
    url: "https://raushan32.gumroad.com/l/1000KDPNicheIdeas"
  },
  {
    title: "Create 1000 Amazing Coloring Page Designs with AI",
    price: "₹461.55+",
    image: "images/product-4.jpg",
    url: "https://raushan32.gumroad.com/l/500-ai-coloring-prompts"
  }
];

const ARROW_ICON = `<svg class="link-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;
const SMALL_ARROW_ICON = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`;

const linksContainer = document.getElementById("links-list");
const productsGrid = document.getElementById("products-grid");

function renderLinks() {
  LINKS.forEach((item, index) => {
    const anchor = document.createElement("a");
    anchor.className = "link-card";
    anchor.style.animationDelay = `${index * 60}ms`;
    anchor.href = item.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    anchor.innerHTML = `
      <span class="link-icon" aria-hidden="true">${item.icon}</span>
      <span class="link-label"></span>
      ${ARROW_ICON}
    `;
    anchor.querySelector(".link-label").textContent = item.label;

    linksContainer.appendChild(anchor);
  });
}

function renderProducts() {
  PRODUCTS.forEach((product, index) => {
    const card = document.createElement("a");
    card.className = "product-card";
    card.style.animationDelay = `${(index + 1) * 70}ms`;
    card.href = product.url;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    card.innerHTML = `
      <div class="product-thumb">
        <img class="product-image" loading="lazy" />
      </div>
      <div class="product-info">
        <h2 class="product-title"></h2>
        <div class="product-footer">
          <span class="product-price"></span>
          <span class="product-cta">View ${SMALL_ARROW_ICON}</span>
        </div>
      </div>
    `;

    const img = card.querySelector(".product-image");
    img.src = product.image;
    img.alt = product.title;

    card.querySelector(".product-title").textContent = product.title;
    card.querySelector(".product-price").textContent = product.price;

    productsGrid.appendChild(card);
  });
}

renderLinks();
renderProducts();
