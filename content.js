/* ==========================================================================
   Ramdev Grain Center — Content Data & Interactive Logic
   Edit business text, founder caption, client names, or products right here.
   ========================================================================== */

const SITE_DATA = {
  phoneRaw: "917698229690",
  phoneDisplay: "+91 76982 29690",

  founder: {
    name: "Amit Oswal",
    role: "Founder"
  },

  stats: [
    { value: "2,500+", label: "Products in Stock" },
    { value: "250+", label: "Grocery Categories" },
    { value: "Since 2009", label: "Serving Ahmedabad" }
  ],

  storyHeading: "Started in 2009. Built on everyday trust.",
  storyParagraphs: [
    "Ramdev Grain Center started in 2009 as a small retail grocery store in Ahmedabad. Through consistent quality and fair dealing, we grew into a reliable wholesale and HORECA supplier for hotels, restaurants, and caterers.",
    "Today, we bring 2,500+ spices, grains, pulses, dry fruits, oils, sauces, and tinned foods under one roof—sourced from trusted vendors at honest wholesale prices.",
    "<strong>300+ satisfied customers</strong> trust us for their daily kitchen supplies."
  ],

  whyUs: [
    {
      title: "Consistent Product Quality",
      text: "Fresh, thoroughly checked grains, spices, dry fruits, and tinned foods suited for commercial kitchens."
    },
    {
      title: "Reliable HORECA Supply",
      text: "Steady inventory across staple and specialty categories so daily kitchen operations stay uninterrupted."
    },
    {
      title: "Competitive Wholesale Rates",
      text: "Transparent pricing structure recognized across Ahmedabad for honest value for money."
    },
    {
      title: "Reputed Vendor Network",
      text: "Sourced directly from established brands, trusted mills, and long-standing industry suppliers."
    },
    {
      title: "2,500+ Items Under One Roof",
      text: "Consolidate flour, whole spices, pulses, oils, crushes, sauces, and pantry items in a single order."
    },
    {
      title: "Open, Direct Communication",
      text: "Direct owner-level accountability—when a kitchen needs answers or urgent stock, we respond promptly."
    }
  ],

  clientSegments: [
    "Hotels",
    "Restaurants",
    "Caterers",
    "Industrial Caterers",
    "Cafes & Clubs",
    "Hospitals",
    "NGOs & Trusts",
    "Tiffin Services",
    "Paying Guest (PG) Kitchens",
    "Dark / Cloud Kitchens",
    "Social & Festive Events"
  ],

  /* Replace with confirmed client names once verified */
  featuredClients: [
    { name: "Taj Skyline", type: "Hotel" },
    { name: "Fern Group", type: "Hotel Group" },
    { name: "Sankalp Group", type: "Restaurant Group" },
    { name: "Havmor", type: "Dining & Hospitality" },
    { name: "HCG Hospital", type: "Hospital" },
    { name: "Sterling Hospital", type: "Hospital" },
    { name: "Pride Plaza", type: "Hotel" },
    { name: "Ginger Hotel Group", type: "Hotel Group" }
  ],

  /* Complete Cleaned Product Catalogue (14 Categories) */
  categories: [
    {
      id: "flour",
      name: "Flour & Atta",
      groups: [
        {
          label: "Flours & Semolina",
          items: [
            "Atta Ashirwad Multigrain",
            "Atta Chakki Premium",
            "Atta Wheat Chakki Premium",
            "Atta Wheat Ashirwad",
            "Atta Wheat Big",
            "Atta Tandoori",
            "Besan",
            "Besan (Gaay Chaap)",
            "Besan Jadu",
            "Bajri Flour",
            "Corn Flour Gold",
            "Dhokla Flour",
            "Handva Flour",
            "Idli Rava",
            "Jowar Flour",
            "Maida",
            "Makkai Flour",
            "Moong Dal Flour",
            "Moraiyo Flour",
            "Moong Flour",
            "Ragi Flour",
            "Rajgira Flour",
            "Rice Flour",
            "Sooji",
            "Sooji (Uttam)",
            "Soyabean Flour",
            "Singoda Flour",
            "Urad Dal Flour"
          ]
        }
      ]
    },
    {
      id: "blended-spices",
      name: "Blended Spices",
      groups: [
        {
          label: "Masalas & Ground Spices",
          items: [
            "Amchur Powder",
            "Pav Bhaji Masala",
            "Black Pepper Chinese Powder",
            "Black Pepper Powder",
            "Chaat Masala",
            "Chaas Masala",
            "Chhole Masala",
            "Chicken Masala",
            "Chilli Powder",
            "Coriander Powder",
            "Coriander-Cumin Powder",
            "Cumin Powder",
            "Deggi Mirch",
            "Garam Masala",
            "Hing Powder",
            "Jaljeera Masala",
            "Kashmiri Chilli Powder",
            "Kasuri Methi",
            "Kitchen King Masala",
            "Meat Masala",
            "Premium Chilli Powder",
            "Premium Turmeric Powder",
            "Sambhar Masala",
            "Shahi Biryani Masala",
            "Sunth Powder",
            "Table Masala",
            "Tandoori Chicken Masala",
            "Tea Masala",
            "Turmeric Powder",
            "White Pepper Chinese Powder",
            "White Pepper Powder"
          ]
        }
      ]
    },
    {
      id: "whole-spices",
      name: "Whole Spices",
      groups: [
        {
          label: "Khada Masala & Whole Seeds",
          items: [
            "Ajwain",
            "Amchur Whole",
            "Badiyan (Star Anise)",
            "Big Elaichi",
            "Black Pepper Whole",
            "Chilli Kolhapuri",
            "Chilli Resham Patta",
            "Coriander Whole",
            "Dagad Phool",
            "Elaichi Green",
            "Gulab Patti",
            "Hing Whole",
            "Haldi Whole",
            "Imli Seedless",
            "Jaiphal (Nutmeg)",
            "Javitri (Mace)",
            "Jeera Whole",
            "Kabab Chini",
            "Kalonji",
            "Kokam",
            "Laving (Cloves)",
            "Methi Whole",
            "Nagkesar",
            "Rai Big",
            "Rai Small",
            "Shahi Jeera",
            "Sunth Whole",
            "Taj Lakda (Cinnamon)",
            "Tej Patta (Bay Leaf)",
            "Variyali Green",
            "White Pepper Whole"
          ]
        }
      ]
    },
    {
      id: "pulses-lentils",
      name: "Pulses & Lentils",
      groups: [
        {
          label: "Whole Pulses",
          items: [
            "Chana Desi",
            "Chola Red",
            "Chola White",
            "Green Peas",
            "Kabuli Chana",
            "Masoor Whole",
            "Moong Whole",
            "Moth",
            "Rajma Red",
            "Rajma Red Kashmiri",
            "Rajma White",
            "Toor Whole",
            "Urad Whole",
            "Val",
            "White Peas"
          ]
        },
        {
          label: "Lentils (Dal)",
          items: [
            "Chana Dal",
            "Masoor Dal",
            "Moong Mogar Dal (Yellow)",
            "Moong Dal (Green)",
            "Moth Dal",
            "Toor Dal (Tukdi)",
            "Toor Dal (Oily)",
            "Toor Dal (Dry)",
            "Urad Dal (Black)",
            "Urad Dal (White)",
            "Val Dal"
          ]
        }
      ]
    },
    {
      id: "rice",
      name: "Rice",
      groups: [
        {
          label: "Basmati & Regional Rice",
          items: [
            "Daily Rice",
            "Rozana Rice",
            "Dilkhush Rice",
            "Silver Basmati Rice",
            "Gold Basmati Rice",
            "Platinum Basmati Rice",
            "Tibar Basmati Rice",
            "Dubar Basmati Rice",
            "Mogra Basmati Rice",
            "Mini Mogra Basmati Rice",
            "Gujarat-17 Rice",
            "Kanki Rice",
            "IR Rice",
            "Dosa Rice",
            "Sella 999 Rice",
            "Daawat Basmati Rice",
            "India Gate Basmati Rice",
            "Tilda Resham Rice",
            "Risotto Rice",
            "Ultimate Basmati Rice",
            "Lal Qilla Basmati Rice",
            "Brown Rice",
            "Aeroplane Rice",
            "Poha"
          ]
        }
      ]
    },
    {
      id: "dry-fruits",
      name: "Dry Fruits & Nuts",
      groups: [
        {
          label: "Dry Fruits, Nuts & Seeds",
          items: [
            "Anjeer (Figs)",
            "Badam (Almond)",
            "Badam Katran",
            "Black Til",
            "Charoli",
            "Coconut Powder",
            "Coconut Whole",
            "Dalwal",
            "Kaju Kani",
            "Kaju Tukda",
            "Kaju Fada",
            "Kaju Whole",
            "Khajoor (Dates)",
            "Kharek",
            "Khus Khus (Poppy Seeds)",
            "Kishmish (Raisins)",
            "Magajtari (Melon Seeds)",
            "Makhana",
            "Peanut Split",
            "Peanut (Singdana)",
            "Pista Katran",
            "Pistachio Without Shell",
            "Shrifal",
            "Walnut Split",
            "White Til"
          ]
        }
      ]
    },
    {
      id: "crush-syrup-juice",
      name: "Crush, Syrup & Juice",
      groups: [
        {
          label: "Fruit Crushes",
          items: [
            "Black Currant Crush",
            "Blueberry Crush",
            "Green Apple Crush",
            "Guava Crush",
            "Kiwi Crush",
            "Litchi Crush",
            "Mango Crush",
            "Orange Crush",
            "Pineapple Crush",
            "Strawberry Crush"
          ]
        },
        {
          label: "Syrups & Cordials",
          items: [
            "Blue Curacao Cordial",
            "Chocolate Syrup",
            "Green Mint Mojito",
            "Khus Syrup",
            "Lime Cordial",
            "Mojito Mint",
            "Rose Syrup",
            "Yellow Mint Mojito"
          ]
        },
        {
          label: "Juices",
          items: [
            "Apple Juice",
            "Cranberry Juice",
            "Grape Juice",
            "Guava Juice",
            "Litchi Juice",
            "Mango Juice",
            "Mix Fruit Juice",
            "Orange Juice",
            "Pineapple Juice",
            "Pomegranate Juice"
          ]
        }
      ]
    },
    {
      id: "sauces-jams",
      name: "Jams, Sauces & Ketchup",
      groups: [
        {
          label: "Sauces, Dressings & Jams",
          items: [
            "8 to 8 Sauce",
            "8 to 9 Sauce",
            "Barbecue Sauce",
            "Black Pepper Sauce",
            "Capsico Sauce",
            "Green Chilli Sauce",
            "HP Sauce",
            "Eggless Mayonnaise",
            "Mint Mayonnaise",
            "Mix Fruit Jam",
            "Mustard Sauce",
            "Oyster Sauce",
            "Paprika Sauce",
            "Peri Peri Sauce",
            "Pineapple Jam",
            "Plum Sauce",
            "Red Chilli Sauce",
            "Red Pepper Sauce",
            "Schezwan Sauce",
            "Soya Sauce",
            "Sweet Chilli Sauce",
            "Teriyaki Sauce",
            "Thai Chilli Sauce",
            "Tabasco Sauce",
            "Tomato Ketchup",
            "Tomato Ketchup Sachet",
            "Veg Hoisin Sauce",
            "Vinegar",
            "Worcestershire Sauce"
          ]
        }
      ]
    },
    {
      id: "tinfood-paste",
      name: "Tin Food & Curry Pastes",
      groups: [
        {
          label: "Tinned Foods",
          items: [
            "Alphonso Mango Pulp",
            "Baby Corn",
            "Baked Beans",
            "Bamboo Shoot",
            "Black Olive Pitted",
            "Black Olive Sliced",
            "Capers",
            "Coconut Cream",
            "Coconut Milk",
            "Fruit Cocktail",
            "Green Olive Pitted",
            "Green Olive Sliced",
            "Jalapeno Sliced",
            "Mushroom Button",
            "Mushroom Sliced",
            "Pineapple Sliced",
            "Pineapple Tidbits",
            "Red Cherry",
            "Sarson Ka Saag",
            "Sweet Corn Cream",
            "Sweet Corn Kernel",
            "Tomato Puree",
            "Water Chestnut",
            "Whole Peeled Tomatoes"
          ]
        },
        {
          label: "Pastes & Curry Bases",
          items: [
            "Birista (Fried Onion)",
            "Garlic Paste",
            "Ginger Garlic Paste",
            "Green Curry Paste",
            "Panang Curry Paste",
            "Red Chilli Paste",
            "Red Curry Paste",
            "Sambhar Paste",
            "Tom Yum Paste",
            "Yellow Curry Paste"
          ]
        }
      ]
    },
    {
      id: "pasta-noodles",
      name: "Pasta & Noodles",
      groups: [
        {
          label: "Pasta",
          items: [
            "Pasta Fusilli / Rotini",
            "Pasta Penne",
            "Pasta Farfalle",
            "Pasta Lasagna",
            "Pasta Fettuccine",
            "Pasta Spaghetti",
            "Pasta Conchiglie",
            "Macaroni",
            "Vermicelli Sev"
          ]
        },
        {
          label: "Noodles",
          items: [
            "Hakka Noodles",
            "Rice Stick Noodles",
            "Glass Noodles",
            "Maggi Noodles"
          ]
        }
      ]
    },
    {
      id: "papad-mix-mukhwas",
      name: "Papad, Achar, Mix & Mukhwas",
      groups: [
        {
          label: "Papad & Achar",
          items: [
            "Papad (Big)",
            "Papad (Small)",
            "Khichiya Papad",
            "Mix Achar (17 kg)",
            "Mix Achar (5 kg)",
            "Mango Achar"
          ]
        },
        {
          label: "Instant Mixes",
          items: [
            "Gulab Jamun Mix",
            "Idli Mix",
            "Dalwada Mix",
            "Gota Mix",
            "Dosa Mix",
            "Meduvada Mix"
          ]
        },
        {
          label: "Food Colors",
          items: [
            "Apple Green",
            "Chocolate Brown",
            "Kesari",
            "Lemon Yellow",
            "Orange Red",
            "Raspberry Red",
            "Tomato Red"
          ]
        },
        {
          label: "Mukhwas",
          items: [
            "Variyali",
            "Sweet Variyali",
            "Lakhnavi Variyali",
            "Roasted Variyali",
            "Roasted Mix Mukhwas",
            "Dhana Dal",
            "Tutti Frutti"
          ]
        }
      ]
    },
    {
      id: "oil-ghee",
      name: "Oil & Ghee",
      groups: [
        {
          label: "Edible Oils & Ghee",
          items: [
            "Groundnut Oil",
            "Cottonseed Oil",
            "Sunflower Oil",
            "Soyabean Oil",
            "Mustard Oil",
            "Olive Oil",
            "Salad Oil",
            "Amul Desi Ghee",
            "Vanaspati Ghee"
          ]
        }
      ]
    },
    {
      id: "morning-sugar-salt",
      name: "Morning, Sugar & Salt",
      groups: [
        {
          label: "Morning Essentials",
          items: [
            "Coffee",
            "Coffee Sachet",
            "Tea",
            "Tea Bags",
            "Green Tea",
            "Lemon Tea",
            "Bournvita",
            "Corn Flakes",
            "Choco Flakes",
            "Milk Powder"
          ]
        },
        {
          label: "Sugar, Salt & Jaggery",
          items: [
            "Salt",
            "Black Salt",
            "Sugar",
            "Bura Sugar",
            "Crystal Sugar",
            "Sugar Free",
            "Sugar Cubes",
            "White Jaggery (Kolhapuri Gud)",
            "Brown Jaggery (Desi Gud)"
          ]
        }
      ]
    },
    {
      id: "mexican-chinese-others",
      name: "Mexican, Chinese & Others",
      groups: [
        {
          label: "Mexican & Chinese Seasonings",
          items: [
            "Chilli Flakes",
            "Chilli Flakes Sachet",
            "Mixed Herbs",
            "Oregano",
            "Oregano Sachet",
            "Oregano Seasoning",
            "Rosemary",
            "Parsley",
            "Basil",
            "Pasta Seasoning",
            "Ajinomoto",
            "Bread Crumbs",
            "Maggi Cube",
            "Chocolate Powder",
            "Coconut Milk Powder"
          ]
        },
        {
          label: "Other Kitchen Essentials",
          items: [
            "Custard Powder",
            "Limbu Phool (Citric Acid)",
            "Baking Powder",
            "Aromatic Powder",
            "Saji Phool (Tata Soda)",
            "Rose Water",
            "Kewra Water",
            "Honey",
            "Soya Vadi"
          ]
        }
      ]
    }
  ]
};

/* ==========================================================================
   Application State & DOM Initialization
   ========================================================================== */

let activeCategoryId = SITE_DATA.categories[0].id;
let searchQuery = "";
const selectedItems = new Map(); // item name -> quantity text

document.addEventListener("DOMContentLoaded", () => {
  renderStaticSections();
  renderCategoryTabs();
  renderCatalogue();
  setupNavigation();
  setupSearch();
  setupShortlistBar();
  setupInquiryForm();

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

function renderStaticSections() {
  // Hero stats
  const statsContainer = document.getElementById("heroStats");
  statsContainer.innerHTML = SITE_DATA.stats
    .map(
      (s) => `
      <div class="stat-item">
        <strong>${s.value}</strong>
        <span>${s.label}</span>
      </div>`
    )
    .join("");

  // Founder & Story
  document.getElementById("founderName").textContent = SITE_DATA.founder.name;
  document.getElementById("founderRole").textContent = SITE_DATA.founder.role;
  document.getElementById("storyHeading").textContent = SITE_DATA.storyHeading;
  document.getElementById("storyParagraphs").innerHTML = SITE_DATA.storyParagraphs
    .map((p) => `<p>${p}</p>`)
    .join("");

  // Why Choose Us
  document.getElementById("whyGrid").innerHTML = SITE_DATA.whyUs
    .map(
      (item, idx) => `
      <article class="why-card">
        <span class="why-index">0${idx + 1}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>`
    )
    .join("");

  // Client Segments
  document.getElementById("segmentList").innerHTML = SITE_DATA.clientSegments
    .map((seg) => `<li>${seg}</li>`)
    .join("");

  // Featured Hospitality Partners
  document.getElementById("partnerGrid").innerHTML = SITE_DATA.featuredClients
    .map(
      (client) => `
      <div class="partner-card">
        <strong>${client.name}</strong>
        <span>${client.type}</span>
      </div>`
    )
    .join("");
}

function getCategoryCount(cat) {
  return cat.groups.reduce((sum, g) => sum + g.items.length, 0);
}

function renderCategoryTabs() {
  const tabsEl = document.getElementById("categoryTabs");
  const totalCount = SITE_DATA.categories.reduce((sum, c) => sum + getCategoryCount(c), 0);

  const allTab = `
    <button type="button" class="cat-tab ${activeCategoryId === "all" ? "active" : ""}" data-cat="all" role="tab">
      All Categories <span class="tab-count">(${totalCount})</span>
    </button>`;

  const catTabs = SITE_DATA.categories
    .map(
      (cat) => `
      <button type="button" class="cat-tab ${activeCategoryId === cat.id ? "active" : ""}" data-cat="${cat.id}" role="tab">
        ${cat.name} <span class="tab-count">(${getCategoryCount(cat)})</span>
      </button>`
    )
    .join("");

  tabsEl.innerHTML = allTab + catTabs;

  tabsEl.querySelectorAll(".cat-tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategoryId = btn.dataset.cat;
      searchQuery = "";
      document.getElementById("productSearch").value = "";
      renderCategoryTabs();
      renderCatalogue();
    });
  });
}

function renderCatalogue() {
  const bodyEl = document.getElementById("catalogueBody");
  const metaEl = document.getElementById("searchMeta");
  const query = searchQuery.trim().toLowerCase();

  const categoriesToScan =
    query || activeCategoryId === "all"
      ? SITE_DATA.categories
      : SITE_DATA.categories.filter((c) => c.id === activeCategoryId);

  let matchedCount = 0;
  let html = "";

  categoriesToScan.forEach((cat) => {
    const filteredGroups = cat.groups
      .map((group) => {
        const items = query
          ? group.items.filter(
              (item) =>
                item.toLowerCase().includes(query) ||
                cat.name.toLowerCase().includes(query) ||
                group.label.toLowerCase().includes(query)
            )
          : group.items;
        return { label: group.label, items };
      })
      .filter((group) => group.items.length > 0);

    if (filteredGroups.length === 0) return;

    const catMatchedTotal = filteredGroups.reduce((sum, g) => sum + g.items.length, 0);
    matchedCount += catMatchedTotal;

    html += `
      <div class="catalogue-category-block">
        <div class="category-block-head">
          <h3>${cat.name}</h3>
          <span>${catMatchedTotal} item${catMatchedTotal > 1 ? "s" : ""}</span>
        </div>
        ${filteredGroups
          .map(
            (group) => `
            ${cat.groups.length > 1 ? `<h4 class="subgroup-title">${group.label}</h4>` : ""}
            <div class="product-grid">
              ${group.items
                .map((item) => {
                  const isSelected = selectedItems.has(item);
                  return `
                    <button
                      type="button"
                      class="product-chip ${isSelected ? "selected" : ""}"
                      data-item="${escapeAttr(item)}"
                      aria-pressed="${isSelected}"
                    >
                      <span>${item}</span>
                      <span class="chip-action">${isSelected ? "Added" : "+ Add"}</span>
                    </button>`;
                })
                .join("")}
            </div>`
          )
          .join("")}
      </div>`;
  });

  if (matchedCount === 0) {
    bodyEl.innerHTML = `
      <div class="empty-state">
        <p>No items matched "<strong>${escapeHtml(searchQuery)}</strong>". Try a broader keyword or call <strong>${SITE_DATA.phoneDisplay}</strong> — we stock 2,500+ items.</p>
      </div>`;
    metaEl.textContent = "0 matching items";
  } else {
    bodyEl.innerHTML = html;
    metaEl.textContent = query
      ? `Found ${matchedCount} item${matchedCount > 1 ? "s" : ""} across all categories`
      : `Showing ${matchedCount} item${matchedCount > 1 ? "s" : ""}`;
  }

  // Bind click events for shortlist selection
  bodyEl.querySelectorAll(".product-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.dataset.item;
      if (selectedItems.has(item)) {
        selectedItems.delete(item);
      } else {
        selectedItems.set(item, "");
      }
      renderCatalogue();
      updateShortlistBar();
    });
  });
}

function setupSearch() {
  const input = document.getElementById("productSearch");
  input.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCatalogue();
  });
}

function formatShortlistLines() {
  return Array.from(selectedItems.entries())
    .map(([item, qty], i) => `${i + 1}. ${item}${qty.trim() ? " — " + qty.trim() : ""}`)
    .join("\n");
}

function renderShortlistPanel() {
  const listEl = document.getElementById("shortlistList");
  listEl.innerHTML = Array.from(selectedItems.entries())
    .map(
      ([item, qty]) => `
      <li class="shortlist-row">
        <span class="shortlist-row-name">${escapeHtml(item)}</span>
        <input
          type="text"
          class="shortlist-qty"
          data-item="${escapeAttr(item)}"
          value="${escapeAttr(qty)}"
          placeholder="Qty e.g. 25 kg"
          aria-label="Quantity for ${escapeAttr(item)}"
        />
        <button type="button" class="shortlist-remove" data-item="${escapeAttr(item)}" aria-label="Remove ${escapeAttr(item)}">&times;</button>
      </li>`
    )
    .join("");

  listEl.querySelectorAll(".shortlist-qty").forEach((input) => {
    input.addEventListener("input", () => {
      selectedItems.set(input.dataset.item, input.value);
    });
  });

  listEl.querySelectorAll(".shortlist-remove").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedItems.delete(btn.dataset.item);
      renderCatalogue();
      updateShortlistBar();
    });
  });
}

function setupShortlistBar() {
  const toFormBtn = document.getElementById("shortlistToFormBtn");
  const waBtn = document.getElementById("shortlistWhatsappBtn");
  const clearBtn = document.getElementById("shortlistClearBtn");
  const qtyBtn = document.getElementById("shortlistQtyBtn");
  const panel = document.getElementById("shortlistPanel");
  const panelClose = document.getElementById("shortlistPanelClose");

  qtyBtn.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) {
      renderShortlistPanel();
      const firstInput = panel.querySelector(".shortlist-qty");
      if (firstInput) firstInput.focus();
    }
  });

  panelClose.addEventListener("click", () => {
    panel.hidden = true;
  });

  toFormBtn.addEventListener("click", () => {
    const textarea = document.getElementById("buyerItems");
    textarea.value = `Wholesale inquiry for:\n${formatShortlistLines()}`;
    panel.hidden = true;
    document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
    textarea.focus();
  });

  waBtn.addEventListener("click", () => {
    const message = `Hello Ramdev Grain Center, please share wholesale rates for the following items:\n\n${formatShortlistLines()}`;
    window.open(
      `https://wa.me/${SITE_DATA.phoneRaw}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  clearBtn.addEventListener("click", () => {
    selectedItems.clear();
    panel.hidden = true;
    renderCatalogue();
    updateShortlistBar();
  });
}

function updateShortlistBar() {
  const bar = document.getElementById("shortlistBar");
  const panel = document.getElementById("shortlistPanel");
  const countEl = document.getElementById("shortlistCount");
  const previewEl = document.getElementById("shortlistPreview");
  const items = Array.from(selectedItems.keys());

  if (items.length === 0) {
    bar.hidden = true;
    panel.hidden = true;
    document.body.style.paddingBottom = "0";
    return;
  }

  bar.hidden = false;
  document.body.style.paddingBottom = "76px";
  countEl.textContent = `${items.length} item${items.length > 1 ? "s" : ""} selected`;
  previewEl.textContent =
    items.slice(0, 3).join(", ") + (items.length > 3 ? ` +${items.length - 3} more` : "");

  if (!panel.hidden) renderShortlistPanel();
}

function setupNavigation() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("siteNav");

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupInquiryForm() {
  const form = document.getElementById("inquiryForm");
  const copyBtn = document.getElementById("copyFormBtn");
  const feedback = document.getElementById("formFeedback");

  function buildMessage() {
    const name = document.getElementById("buyerName").value.trim();
    const business = document.getElementById("businessName").value.trim();
    const type = document.getElementById("businessType").value;
    const phone = document.getElementById("buyerPhone").value.trim();
    const items = document.getElementById("buyerItems").value.trim();

    if (!name || !business || !phone || !items) {
      feedback.textContent = "Please fill in your name, business name, phone number, and required items.";
      feedback.className = "form-feedback error";
      return null;
    }

    return (
      `Hello Ramdev Grain Center,\n` +
      `Name: ${name}\n` +
      `Business: ${business} (${type})\n` +
      `Phone: ${phone}\n\n` +
      `Requirement:\n${items}`
    );
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const message = buildMessage();
    if (!message) return;

    feedback.textContent = "Opening WhatsApp with your inquiry for +91 76982 29690...";
    feedback.className = "form-feedback success";

    window.open(
      `https://wa.me/${SITE_DATA.phoneRaw}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  });

  copyBtn.addEventListener("click", async () => {
    const message = buildMessage();
    if (!message) return;

    try {
      await navigator.clipboard.writeText(message);
      feedback.textContent = "Inquiry copied. You can now paste it or call +91 76982 29690.";
      feedback.className = "form-feedback success";
    } catch {
      feedback.textContent = "Please call +91 76982 29690 directly to share your requirement.";
      feedback.className = "form-feedback success";
    }
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
}

function escapeAttr(str) {
  return str.replace(/"/g, "&quot;");
}
