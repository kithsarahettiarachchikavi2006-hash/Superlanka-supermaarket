/* =========================================================
   SUPER LANKA — Bespoke Studio Product Artwork Generator
   Creates shaded studio SVG data-URLs tailored to every product.
   ========================================================= */

(function (global) {
  const CATEGORY_BACKGROUNDS = {
    Groceries: ["#fef9ec", "#f5e6c8", "#d9b882"],
    Beverages: ["#eff6ff", "#dbeafe", "#93c5fd"],
    Fruits: ["#fff7ed", "#ffedd5", "#fdba74"],
    Vegetables: ["#f0fdf4", "#dcfce7", "#86efac"],
    Household: ["#ecfeff", "#cffafe", "#67e8f9"],
    "Personal Care": ["#fdf4ff", "#f3e8ff", "#d8b4fe"]
  };

  function svgToDataUrl(svg) {
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
  }

  function wrapScene(bgTuple, innerMarkup, badgeText = "") {
    const [c1, c2, shadow] = bgTuple || CATEGORY_BACKGROUNDS.Groceries;
    const labelMarkup = badgeText
      ? `<rect x="208" y="16" width="76" height="22" rx="11" fill="rgba(19,34,26,0.08)"/>
         <text x="246" y="31" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="10" font-weight="700" fill="#1f2937">${badgeText}</text>`
      : "";

    return svgToDataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="300" height="200">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${c1}"/>
          <stop offset="100%" stop-color="${c2}"/>
        </linearGradient>
        <filter id="ds" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="7" stdDeviation="6" flood-color="#0f172a" flood-opacity="0.18"/>
        </filter>
      </defs>
      <rect width="300" height="200" fill="url(#bg)"/>
      <ellipse cx="150" cy="172" rx="88" ry="12" fill="${shadow}" opacity="0.45"/>
      ${labelMarkup}
      <g filter="url(#ds)">${innerMarkup}</g>
    </svg>`);
  }

  function drawRiceBag(accent, tag) {
    return `
      <path d="M98,42 Q150,28 202,42 L212,162 Q150,176 88,162 Z" fill="#f7ebd2" stroke="#b68d52" stroke-width="2.5"/>
      <path d="M112,38 Q150,22 188,38" fill="none" stroke="#9b7341" stroke-width="4" stroke-linecap="round"/>
      <rect x="106" y="68" width="88" height="68" rx="10" fill="${accent}"/>
      <circle cx="150" cy="96" r="18" fill="#fffbeb"/>
      <path d="M142,102 Q150,82 158,102 Z" fill="#d97706"/>
      <text x="150" y="128" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="11" font-weight="800" fill="#ffffff">${tag}</text>
    `;
  }

  function drawBowl(fillMain, fillShade, grainColor) {
    return `
      <path d="M78,106 Q150,185 222,106 Z" fill="#7c2d12"/>
      <ellipse cx="150" cy="106" rx="72" ry="20" fill="${fillMain}" stroke="${fillShade}" stroke-width="2"/>
      <path d="M92,104 Q150,62 208,104 Z" fill="${fillMain}"/>
      <circle cx="132" cy="92" r="3" fill="${grainColor}"/><circle cx="150" cy="86" r="3" fill="${grainColor}"/>
      <circle cx="168" cy="94" r="3" fill="${grainColor}"/><circle cx="142" cy="98" r="3" fill="${grainColor}"/>
      <circle cx="158" cy="96" r="3" fill="${grainColor}"/>
    `;
  }

  function drawPouch(mainColor, bandColor, title) {
    return `
      <rect x="96" y="34" width="108" height="134" rx="14" fill="${mainColor}" stroke="rgba(0,0,0,0.14)" stroke-width="2"/>
      <rect x="96" y="34" width="108" height="18" rx="6" fill="rgba(0,0,0,0.08)"/>
      <rect x="104" y="68" width="92" height="58" rx="8" fill="${bandColor}"/>
      <text x="150" y="102" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="13" font-weight="800" fill="#ffffff">${title}</text>
    `;
  }

  function drawBottle(bodyColor, capColor, labelColor, accentColor) {
    return `
      <path d="M118,68 Q122,48 136,44 L136,26 L164,26 L164,44 Q178,48 182,68 L182,160 Q182,170 170,170 L130,170 Q118,170 118,160 Z" fill="${bodyColor}" stroke="rgba(0,0,0,0.16)" stroke-width="2"/>
      <rect x="134" y="18" width="32" height="12" rx="4" fill="${capColor}"/>
      <rect x="118" y="88" width="64" height="46" fill="${labelColor}"/>
      <circle cx="150" cy="111" r="14" fill="${accentColor}"/>
    `;
  }

  function drawPumpBottle(bodyColor, accentColor) {
    return `
      <rect x="112" y="62" width="76" height="108" rx="18" fill="${bodyColor}" stroke="rgba(0,0,0,0.14)" stroke-width="2"/>
      <rect x="140" y="42" width="20" height="20" fill="#f8fafc" stroke="#cbd5e1"/>
      <path d="M132,32 L176,32 L176,42 L132,42 Z" fill="#ffffff" stroke="#cbd5e1"/>
      <rect x="122" y="88" width="56" height="50" rx="8" fill="#ffffff" opacity="0.92"/>
      <circle cx="150" cy="113" r="14" fill="${accentColor}"/>
    `;
  }

  function drawTube(tubeColor, capColor, stripeColor) {
    return `
      <path d="M114,34 L186,34 L172,144 L128,144 Z" fill="${tubeColor}" stroke="rgba(0,0,0,0.15)" stroke-width="2"/>
      <rect x="132" y="144" width="36" height="22" rx="4" fill="${capColor}"/>
      <rect x="124" y="62" width="52" height="44" rx="6" fill="#ffffff" opacity="0.92"/>
      <path d="M128,84 Q150,70 172,84" fill="none" stroke="${stripeColor}" stroke-width="6" stroke-linecap="round"/>
    `;
  }

  function drawSoap(barColor, innerColor) {
    return `
      <rect x="82" y="74" width="136" height="72" rx="28" fill="${barColor}" stroke="rgba(0,0,0,0.15)" stroke-width="2"/>
      <ellipse cx="150" cy="110" rx="44" ry="18" fill="${innerColor}" opacity="0.72"/>
      <circle cx="110" cy="64" r="10" fill="#ffffff" opacity="0.75"/>
      <circle cx="195" cy="66" r="13" fill="#ffffff" opacity="0.75"/>
      <circle cx="212" cy="84" r="7" fill="#ffffff" opacity="0.7"/>
    `;
  }

  function drawToothbrush(handleColor) {
    return `
      <g transform="rotate(-24 150 105)">
        <rect x="64" y="96" width="174" height="16" rx="8" fill="${handleColor}"/>
        <rect x="192" y="76" width="42" height="20" rx="4" fill="#ffffff" stroke="#cbd5e1"/>
        <line x1="202" y1="76" x2="202" y2="96" stroke="#93c5fd" stroke-width="2"/>
        <line x1="212" y1="76" x2="212" y2="96" stroke="#93c5fd" stroke-width="2"/>
        <line x1="222" y1="76" x2="222" y2="96" stroke="#93c5fd" stroke-width="2"/>
      </g>
    `;
  }

  function drawDetergentBox(mainColor, badgeColor) {
    return `
      <rect x="96" y="34" width="108" height="134" rx="10" fill="${mainColor}" stroke="rgba(0,0,0,0.16)" stroke-width="2"/>
      <rect x="122" y="24" width="56" height="12" rx="4" fill="rgba(0,0,0,0.2)"/>
      <circle cx="150" cy="96" r="30" fill="${badgeColor}"/>
      <circle cx="150" cy="96" r="17" fill="#ffffff" opacity="0.9"/>
    `;
  }

  function getProductImage(product) {
    const id = String(product[0]);
    const name = String(product[1]).toLowerCase();
    const category = String(product[2]);
    const bg = CATEGORY_BACKGROUNDS[category] || CATEGORY_BACKGROUNDS.Groceries;

    // Specific products with rich, recognizable artwork
    if (name.includes("basmathi")) return wrapScene(bg, drawRiceBag("#15803d", "BASMATHI"), "1 kg");
    if (name.includes("nadu")) return wrapScene(bg, drawRiceBag("#b91c1c", "NADU RICE"), "1 kg");
    if (name.includes("keeri samba")) return wrapScene(bg, drawRiceBag("#0f766e", "KEERI"), "1 kg");
    if (name.includes("dhal")) return wrapScene(bg, drawBowl("#f97316", "#c2410c", "#fed7aa"), "500 g");
    if (name.includes("green grams")) return wrapScene(bg, drawBowl("#4d7c0f", "#365314", "#bef264"), "500 g");

    if (name.includes("tea")) {
      return wrapScene(bg, `
        <rect x="98" y="42" width="104" height="124" rx="10" fill="#065f46" stroke="#064e3b" stroke-width="2"/>
        <rect x="98" y="42" width="104" height="18" rx="5" fill="#f59e0b"/>
        <ellipse cx="150" cy="108" rx="28" ry="20" fill="#ecfdf5"/>
        <path d="M138,112 Q150,88 164,104 Q152,124 138,112 Z" fill="#16a34a"/>
      `, "CEYLON");
    }

    if (name.includes("coffee")) {
      return wrapScene(bg, `
        <rect x="108" y="54" width="84" height="114" rx="14" fill="#451a03" stroke="#290f02" stroke-width="2"/>
        <rect x="114" y="38" width="72" height="18" rx="5" fill="#d97706"/>
        <rect x="114" y="84" width="72" height="52" rx="6" fill="#fef3c7"/>
        <ellipse cx="150" cy="110" rx="14" ry="18" fill="#78350f"/>
        <path d="M150,94 Q156,110 150,126" stroke="#fef3c7" stroke-width="2" fill="none"/>
      `, "ROAST");
    }

    if (name.includes("milk")) return wrapScene(bg, drawBottle("#ffffff", "#2563eb", "#3b82f6", "#ffffff"), "FRESH");
    if (name.includes("necto")) return wrapScene(bg, drawBottle("#e11d48", "#9f1239", "#fff1f2", "#e11d48"), "NECTO");
    if (name.includes("orange crush")) return wrapScene(bg, drawBottle("#f97316", "#c2410c", "#fff7ed", "#f97316"), "CRUSH");

    if (name.includes("ice cream")) {
      return wrapScene(bg, `
        <path d="M104,104 L196,104 L182,168 L118,168 Z" fill="#fde68a" stroke="#d97706" stroke-width="2"/>
        <circle cx="132" cy="92" r="24" fill="#fbcfe8"/>
        <circle cx="168" cy="92" r="24" fill="#fef08a"/>
        <circle cx="150" cy="74" r="26" fill="#ffffff"/>
        <circle cx="150" cy="48" r="8" fill="#dc2626"/>
      `, "CHILLED");
    }

    if (name.includes("wheat flour")) return wrapScene(bg, drawPouch("#fef3c7", "#d97706", "WHEAT"), "1 kg");
    if (name.includes("kurakkan")) return wrapScene(bg, drawPouch("#78350f", "#b45309", "KURAKKAN"), "1 kg");
    if (name.includes("rice flour")) return wrapScene(bg, drawPouch("#f8fafc", "#15803d", "RICE FLOUR"), "PACK");
    if (name.includes("kottu")) return wrapScene(bg, drawPouch("#dc2626", "#facc15", "KOTTU ME"), "NOODLE");
    if (name.includes("maggi")) return wrapScene(bg, drawPouch("#facc15", "#dc2626", "NOODLES"), "PACK");
    if (name.includes("white sugar")) return wrapScene(bg, drawPouch("#e0f2fe", "#0284c7", "SUGAR"), "1 kg");
    if (name.includes("cooking salt")) return wrapScene(bg, drawPouch("#f1f5f9", "#0f766e", "SALT"), "400 g");
    if (name.includes("coconut oil")) return wrapScene(bg, drawBottle("#fef08a", "#92400e", "#ffffff", "#16a34a"), "500 ml");

    if (name.includes("banana")) {
      return wrapScene(bg, `
        <path d="M88,128 Q128,44 214,82 Q166,128 104,146 Z" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        <path d="M98,144 Q138,68 220,104 Q170,148 112,162 Z" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
        <rect x="88" y="122" width="14" height="22" rx="4" transform="rotate(-25 88 122)" fill="#713f12"/>
      `, "1 kg");
    }

    if (name.includes("papaya")) {
      return wrapScene(bg, `
        <ellipse cx="145" cy="110" rx="68" ry="42" transform="rotate(-14 145 110)" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
        <ellipse cx="150" cy="110" rx="50" ry="26" transform="rotate(-14 150 110)" fill="#fb923c"/>
        <circle cx="142" cy="110" r="4" fill="#1c1917"/><circle cx="152" cy="106" r="4" fill="#1c1917"/>
        <circle cx="158" cy="114" r="4" fill="#1c1917"/><circle cx="148" cy="116" r="4" fill="#1c1917"/>
      `, "1 kg");
    }

    if (name.includes("apple")) {
      return wrapScene(bg, `
        <circle cx="150" cy="112" r="48" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
        <circle cx="132" cy="96" r="14" fill="#fca5a5" opacity="0.35"/>
        <path d="M150,64 Q156,42 168,38" fill="none" stroke="#713f12" stroke-width="5" stroke-linecap="round"/>
        <ellipse cx="170" cy="52" rx="16" ry="8" transform="rotate(-25 170 52)" fill="#16a34a"/>
      `, "1 kg");
    }

    if (name.includes("orange")) {
      return wrapScene(bg, `
        <circle cx="150" cy="112" r="48" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
        <circle cx="132" cy="96" r="14" fill="#fed7aa" opacity="0.45"/>
        <circle cx="150" cy="66" r="5" fill="#15803d"/>
        <ellipse cx="166" cy="58" rx="15" ry="7" transform="rotate(-20 166 58)" fill="#16a34a"/>
      `, "1 kg");
    }

    if (name.includes("potato")) {
      return wrapScene(bg, `
        <ellipse cx="132" cy="118" rx="46" ry="30" transform="rotate(-12 132 118)" fill="#d6b484" stroke="#a17a49" stroke-width="2"/>
        <ellipse cx="176" cy="108" rx="40" ry="26" transform="rotate(14 176 108)" fill="#c9a36f" stroke="#855e32" stroke-width="2"/>
        <circle cx="122" cy="114" r="2.5" fill="#855e32"/><circle cx="144" cy="124" r="2.5" fill="#855e32"/>
      `, "1 kg");
    }

    if (name.includes("tomato")) {
      return wrapScene(bg, `
        <circle cx="130" cy="116" r="38" fill="#ef4444" stroke="#b91c1c" stroke-width="2"/>
        <circle cx="174" cy="120" r="34" fill="#dc2626" stroke="#991b1b" stroke-width="2"/>
        <path d="M130,78 L120,68 M130,78 L140,68 M130,78 L130,64" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
      `, "1 kg");
    }

    if (name.includes("carrot")) {
      return wrapScene(bg, `
        <path d="M88,144 L194,76 L208,98 Z" fill="#f97316" stroke="#c2410c" stroke-width="2"/>
        <path d="M106,158 L208,104 L218,124 Z" fill="#ea580c" stroke="#c2410c" stroke-width="2"/>
        <path d="M200,86 Q226,56 238,72" fill="none" stroke="#16a34a" stroke-width="6" stroke-linecap="round"/>
        <path d="M214,112 Q240,92 250,108" fill="none" stroke="#15803d" stroke-width="6" stroke-linecap="round"/>
      `, "1 kg");
    }

    if (name.includes("onion")) {
      return wrapScene(bg, `
        <circle cx="132" cy="116" r="38" fill="#be185d" stroke="#831843" stroke-width="2"/>
        <circle cx="176" cy="122" r="32" fill="#9d174d" stroke="#831843" stroke-width="2"/>
        <path d="M132,78 L132,62 M176,90 L176,76" stroke="#831843" stroke-width="4" stroke-linecap="round"/>
      `, "1 kg");
    }

    if (name.includes("pumpkin")) {
      return wrapScene(bg, `
        <ellipse cx="150" cy="116" rx="64" ry="48" fill="#ea580c"/>
        <ellipse cx="150" cy="116" rx="42" ry="48" fill="#f97316"/>
        <ellipse cx="150" cy="116" rx="20" ry="48" fill="#fb923c"/>
        <path d="M144,68 Q150,42 162,48 L158,70 Z" fill="#15803d"/>
      `, "1 kg");
    }

    if (name.includes("chillies")) {
      return wrapScene(bg, `
        <path d="M98,136 Q142,138 198,82 Q168,148 98,136 Z" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
        <path d="M112,154 Q158,154 214,104 Q180,166 112,154 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
        <path d="M198,82 L212,72 M214,104 L228,94" stroke="#14532d" stroke-width="4" stroke-linecap="round"/>
      `, "250 g");
    }

    if (name.includes("garlic")) {
      return wrapScene(bg, `
        <path d="M150,52 Q112,86 106,126 Q106,158 150,158 Q194,158 194,126 Q188,86 150,52 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
        <path d="M150,52 Q132,102 134,156 M150,52 Q168,102 166,156" fill="none" stroke="#e2e8f0" stroke-width="2"/>
      `, "250 g");
    }

    if (name.includes("lysol")) return wrapScene(bg, drawBottle("#fbbf24", "#92400e", "#ffffff", "#dc2626"), "CLEAN");
    if (name.includes("surf excel")) return wrapScene(bg, drawDetergentBox("#2563eb", "#facc15"), "1 kg");
    if (name.includes("detergent")) return wrapScene(bg, drawDetergentBox("#0ea5e9", "#fde047"), "WASH");
    if (name.includes("dishwash") || name.includes("sunlight")) return wrapScene(bg, drawBottle("#facc15", "#16a34a", "#ffffff", "#16a34a"), "LEMON");
    if (name.includes("harpic")) return wrapScene(bg, drawBottle("#0284c7", "#dc2626", "#dc2626", "#ffffff"), "CLEAN");

    if (name.includes("signal toothpaste")) return wrapScene(bg, drawTube("#ffffff", "#2563eb", "#dc2626"), "CARE");
    if (name.includes("clogard")) return wrapScene(bg, drawTube("#ef4444", "#ffffff", "#ffffff"), "FRESH");
    if (name.includes("closeup")) return wrapScene(bg, drawTube("#dc2626", "#111827", "#fca5a5"), "GEL");
    if (name.includes("toothbrush")) return wrapScene(bg, drawToothbrush(id === "123" ? "#dc2626" : "#0ea5e9"), "BRUSH");

    if (name.includes("pears")) return wrapScene(bg, drawSoap("#f9a8d4", "#fdf2f8"), "BABY");
    if (name.includes("lifebuoy soap")) return wrapScene(bg, drawSoap("#ef4444", "#fee2e2"), "SOAP");
    if (name.includes("vim")) return wrapScene(bg, drawSoap("#16a34a", "#fef08a"), "DISH");

    if (name.includes("hand wash")) return wrapScene(bg, drawPumpBottle("#ef4444", "#dc2626"), "WASH");
    if (name.includes("clear")) return wrapScene(bg, drawBottle("#1e293b", "#0ea5e9", "#0ea5e9", "#ffffff"), "SHAMPOO");
    if (name.includes("head & shoulders")) return wrapScene(bg, drawBottle("#ffffff", "#2563eb", "#2563eb", "#93c5fd"), "SHAMPOO");
    if (name.includes("baby shampoo")) return wrapScene(bg, drawBottle("#fde047", "#f59e0b", "#ffffff", "#fb923c"), "200 ml");
    if (name.includes("face wash")) return wrapScene(bg, drawTube("#10b981", "#ffffff", "#ffffff"), "100 ml");
    if (name.includes("body lotion")) return wrapScene(bg, drawPumpBottle("#fbcfe8", "#db2777"), "200 ml");
    if (name.includes("hair oil")) return wrapScene(bg, drawBottle("#15803d", "#ca8a04", "#fef3c7", "#16a34a"), "200 ml");
    if (name.includes("sponge")) {
      return wrapScene(bg, `
        <ellipse cx="150" cy="112" rx="60" ry="38" fill="#fde047" stroke="#eab308" stroke-width="2.5"/>
        <circle cx="126" cy="102" r="5" fill="#ca8a04" opacity="0.35"/>
        <circle cx="154" cy="96" r="6" fill="#ca8a04" opacity="0.35"/>
        <circle cx="174" cy="116" r="4" fill="#ca8a04" opacity="0.35"/>
        <circle cx="140" cy="126" r="5" fill="#ca8a04" opacity="0.35"/>
      `, "BATH");
    }

    // Fallback for any newly added Officer products
    return wrapScene(bg, drawPouch("#0f6840", "#16a34a", category.toUpperCase()), "NEW");
  }

  global.SuperLankaVisuals = {
    getProductImage,
    categoryBanners: {
      Groceries: "assets/cat-groceries.svg",
      Beverages: "assets/cat-beverages.svg",
      Fruits: "assets/cat-fruits.svg",
      Vegetables: "assets/cat-vegetables.svg",
      Household: "assets/cat-household.svg",
      "Personal Care": "assets/cat-personal-care.svg"
    }
  };
})(window);
