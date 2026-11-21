import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  applyCatalogFilters,
  initializeHomePrototype,
  resetFilters,
  setCatalogProducts,
  sortCatalog,
  updateCheckoutView,
} from "@/components/prototypes/home-interactions";
import { THEMATIC_CATEGORIES } from "@/components/prototypes/catalog-categories";

const FIXTURE_PRODUCTS = [
  {
    id: "cuadro-virgen-guadalupe",
    name: "Cuadro Virgen de Guadalupe",
    category: "Arte en papel",
<<<<<<< HEAD
    price: 120000,
    status: "Disponible",
    statusClass: "bg-[#83D9D9]/40 text-[#173D68]",
    desc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
  },
  {
    id: "cuadro-corazon",
=======
    price: 140000,
    status: "Disponible",
    statusClass: "bg-[#83D9D9]/40 text-[#173D68]",
    desc: "Arte en papel varios tamaños con marco en MDF.",
    imgDesc: "Cuadro Virgen de Guadalupe",
  },
  {
    id: "cuadro-amor",
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
    name: "Cuadro Amor",
    category: "Arte en papel",
    price: 140000,
    status: "Bajo pedido",
    statusClass: "bg-[#F5D35E]/40 text-[#281B18]",
<<<<<<< HEAD
    desc: "Cuadro Amor. Arte en papel varios tamaños con marco en MDF.",
    imgDesc: "Cuadro Amor. Arte en papel varios tamaños con marco en MDF.",
=======
    desc: "Arte en papel varios tamaños con marco en MDF.",
    imgDesc: "Cuadro Amor",
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
  },
  {
    id: "florero-escultorico",
    name: "Florero Escultórico",
    category: "Cemento blanco",
    price: 380000,
    status: "Personalizable",
    statusClass: "bg-[#B7A1DF]/40 text-[#173D68]",
<<<<<<< HEAD
    desc: "Handcrafted sculptural arch vase made of white cast concrete holding delicate dried lavender stems.",
    imgDesc:
      "Handcrafted sculptural arch vase made of white cast concrete holding delicate dried lavender stems.",
=======
    desc: "Moldeado a mano en cemento blanco.",
    imgDesc: "Florero Escultórico",
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
  },
  {
    id: "domino",
    name: "Dominó",
    category: "Resina",
    price: 120000,
    status: "Agotado",
    statusClass: "bg-surface-container text-outline line-through",
    desc: "Set Juego de Dominó Artesanal en resina.",
<<<<<<< HEAD
    imgDesc: "Set Juego de Dominó Artesanal en resina.",
=======
    imgDesc: "Dominó",
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
  },
];

describe("Papelería kawaii catalog filter", () => {
  beforeEach(() => {
    window.sessionStorage.clear();
    document.body.innerHTML = `
      <input id="catalog-search-input" type="text" />
      <input name="cat-filter" type="radio" value="all" />
      <input name="cat-filter" type="radio" value="Arte en papel" />
      <input name="cat-filter" type="radio" value="Resina" />
      <input name="cat-filter" type="radio" value="Cemento blanco" />
      <input name="cat-filter" type="radio" value="Velas" />
      <input name="cat-filter" type="radio" value="Papelería kawaii" checked />
      ${THEMATIC_CATEGORIES.map((category) => `<input name="cat-filter" type="radio" value="${category.name}" />`).join("")}
      <select id="catalog-sort-select">
        <option value="featured">Destacados</option>
        <option value="price-asc">Menor precio</option>
        <option value="price-desc">Mayor precio</option>
        <option value="name">Nombre</option>
      </select>
      <input id="price-range-input" type="range" min="30000" max="500000" value="450000" />
      <span id="price-range-label"></span>
      <input id="filter-disp-disponible" type="checkbox" checked />
      <input id="filter-disp-pedido" type="checkbox" checked />
      <span id="catalog-count-text"></span>
      <div id="catalog-items-container"></div>
      <span id="cart-counter-badge"></span>
      <div id="cart-drawer-items"></div>
      <span id="drawer-subtotal-price"></span>
      <div id="checkout-items-list"></div>
      <span id="checkout-subtotal"></span>
      <select id="shipping-dept"><option value="Bogota">Bogotá</option></select>
      <span id="checkout-shipping"></span>
      <span id="checkout-total"></span>
    `;
    setCatalogProducts(FIXTURE_PRODUCTS);
    resetFilters();
    const kawaiiCategory = document.querySelector<HTMLInputElement>(
      'input[name="cat-filter"][value="Papelería kawaii"]',
    );
    if (!kawaiiCategory) throw new Error("Missing Papelería kawaii test filter.");
    kawaiiCategory.checked = true;
    applyCatalogFilters();
  });

  it("applies the category and displays the empty catalog state", () => {
    applyCatalogFilters();

    expect(document.getElementById("catalog-count-text")?.textContent).toBe(
      "Mostrando 0 piezas de autor",
    );
    expect(document.getElementById("catalog-items-container")?.textContent).toBe(
      "No hay productos que coincidan con estos filtros.",
    );
  });

  it("keeps the candle category independent from cement candle holders", () => {
    const category = document.querySelector<HTMLInputElement>(
      'input[name="cat-filter"][value="Velas"]',
    );
    if (!category) throw new Error("Missing Velas category filter in the test fixture.");

    category.checked = true;
    applyCatalogFilters();

    expect(document.querySelectorAll("#catalog-items-container h3")).toHaveLength(0);
    expect(document.getElementById("catalog-items-container")?.textContent).toContain(
      "No hay productos que coincidan con estos filtros.",
    );

    const cementCategory = document.querySelector<HTMLInputElement>(
      'input[name="cat-filter"][value="Cemento blanco"]',
    );
    if (!cementCategory)
      throw new Error("Missing Cemento blanco category filter in the test fixture.");

    cementCategory.checked = true;
    applyCatalogFilters();

    expect(
      Array.from(
        document.querySelectorAll("#catalog-items-container h3"),
        (item) => item.textContent,
      ),
    ).toEqual(["Florero Escultórico"]);
  });

  it("supports filtering by each seasonal and thematic category", () => {
    for (const category of THEMATIC_CATEGORIES) {
      const option = document.querySelector<HTMLInputElement>(
        `input[name="cat-filter"][value="${category.name}"]`,
      );
      expect(option).not.toBeNull();
      if (!option) continue;

      option.checked = true;
      applyCatalogFilters();

      expect(document.getElementById("catalog-count-text")?.textContent).toBe(
        "Mostrando 0 piezas de autor",
      );
      expect(document.getElementById("catalog-items-container")?.textContent).toBe(
        "No hay productos que coincidan con estos filtros.",
      );
    }
  });

  it("combines search, category, price, and availability filters", () => {
    const search = document.getElementById("catalog-search-input") as HTMLInputElement;
    const category = document.querySelector<HTMLInputElement>(
      'input[name="cat-filter"][value="Arte en papel"]',
    );
    const price = document.getElementById("price-range-input") as HTMLInputElement;
    const disponible = document.getElementById("filter-disp-disponible") as HTMLInputElement;

    if (!category) throw new Error("Missing Arte en papel category filter in the test fixture.");
    search.value = "virgen";
    category.checked = true;
    price.value = "150000";
    applyCatalogFilters();

    expect(document.querySelectorAll("#catalog-items-container h3")).toHaveLength(1);
    expect(document.querySelector("#catalog-items-container h3")?.textContent).toBe(
      "Cuadro Virgen de Guadalupe",
    );

    disponible.checked = false;
    applyCatalogFilters();
    expect(document.querySelector("#catalog-items-container")?.textContent).toContain(
      "No hay productos",
    );
  });

  it("sorts catalog items by price and name", () => {
    const paperCategory = document.querySelector<HTMLInputElement>(
      'input[name="cat-filter"][value="Arte en papel"]',
    );
    if (!paperCategory) throw new Error("Missing Arte en papel category filter in the test fixture.");
    paperCategory.checked = true;
    sortCatalog("name");
    expect(
      Array.from(
        document.querySelectorAll("#catalog-items-container h3"),
        (item) => item.textContent,
      ),
    ).toEqual(["Cuadro Amor", "Cuadro Virgen de Guadalupe"]);

    (document.querySelector('input[name="cat-filter"][value="all"]') as HTMLInputElement).checked =
      true;
    sortCatalog("price-asc");
    const prices = Array.from(
      document.querySelectorAll("#catalog-items-container .font-label-price"),
      (item) => Number(item.textContent?.replace(/\D/g, "")),
    );
    expect(prices).toEqual([...prices].sort((a, b) => a - b));

    sortCatalog("name");
    const names = Array.from(
      document.querySelectorAll("#catalog-items-container h3"),
      (item) => item.textContent ?? "",
    );
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  it("restores every filter to its initial state", () => {
    sortCatalog("name");
    (document.getElementById("catalog-search-input") as HTMLInputElement).value = "sin resultados";
    (
      document.querySelector(
        'input[name="cat-filter"][value="Papelería kawaii"]',
      ) as HTMLInputElement
    ).checked = true;
    (document.getElementById("price-range-input") as HTMLInputElement).value = "30000";
    (document.getElementById("filter-disp-disponible") as HTMLInputElement).checked = false;
    (document.getElementById("filter-disp-pedido") as HTMLInputElement).checked = false;

    setCatalogProducts(FIXTURE_PRODUCTS);
    resetFilters();

    expect((document.getElementById("catalog-search-input") as HTMLInputElement).value).toBe("");
    expect(
      (document.querySelector('input[name="cat-filter"][value="all"]') as HTMLInputElement).checked,
    ).toBe(true);
    expect((document.getElementById("price-range-input") as HTMLInputElement).value).toBe("450000");
    expect((document.getElementById("catalog-sort-select") as HTMLSelectElement).value).toBe(
      "featured",
    );
    expect((document.getElementById("filter-disp-disponible") as HTMLInputElement).checked).toBe(
      true,
    );
    expect((document.getElementById("filter-disp-pedido") as HTMLInputElement).checked).toBe(true);
    expect(document.querySelectorAll("#catalog-items-container h3")).toHaveLength(4);
  });

  it("renders stored cart content as text and updates checkout totals", () => {
    const name = '<img src=x onerror="alert(1)">';
    const category = '<svg onload="alert(2)">';
    window.sessionStorage.setItem(
      "seahorse-cart",
      JSON.stringify([{ id: "stored", name, category, price: 25000, qty: 2 }]),
    );

    initializeHomePrototype();
    updateCheckoutView();

    expect(document.querySelector("#cart-drawer-items img")).toBeNull();
    expect(document.querySelector("#cart-drawer-items svg")).toBeNull();
    expect(document.getElementById("cart-drawer-items")?.textContent).toContain(name);
    expect(document.getElementById("checkout-items-list")?.textContent).toContain(category);
    expect(document.getElementById("drawer-subtotal-price")?.textContent).toContain("50.000");
    expect(document.getElementById("checkout-subtotal")?.textContent).toContain("50.000");
    expect(document.getElementById("checkout-shipping")?.textContent).toContain("14.000");
    expect(document.getElementById("checkout-total")?.textContent).toContain("64.000");
  });

  it("matches products in seasonal and thematic categories using product subcategories", () => {
    setCatalogProducts([
      {
        ...FIXTURE_PRODUCTS[0],
        subcategory: ["Cuadro", "Religioso", "Virgen"],
      },
      {
        ...FIXTURE_PRODUCTS[1],
        subcategory: ["Cuadro", "Amor", "Regalo"],
      },
      {
        ...FIXTURE_PRODUCTS[2],
        subcategory: ["Florero", "Decoración", "Cemento"],
      },
      {
        ...FIXTURE_PRODUCTS[3],
        subcategory: ["Juego", "Resina", "Hogar"],
      },
    ]);

    const religiousFilter = document.querySelector<HTMLInputElement>(
      'input[name="cat-filter"][value="Imágenes religiosas y vírgenes"]',
    );
    const homeFilter = document.querySelector<HTMLInputElement>(
      'input[name="cat-filter"][value="Hogar"]',
    );
    if (!religiousFilter || !homeFilter) {
      throw new Error("Missing thematic category radio filters.");
    }

    religiousFilter.checked = true;
    applyCatalogFilters();
    expect(
      Array.from(
        document.querySelectorAll("#catalog-items-container h3"),
        (item) => item.textContent,
      ),
    ).toEqual(["Cuadro Virgen de Guadalupe"]);

    homeFilter.checked = true;
    applyCatalogFilters();
    expect(
      Array.from(
        document.querySelectorAll("#catalog-items-container h3"),
        (item) => item.textContent,
      ),
    ).toEqual(["Florero Escultórico", "Dominó"]);
  });

  it("recovers from malformed cart data and reports the invalid value", () => {
    const logError = vi.spyOn(console, "error").mockImplementation(() => undefined);
    window.sessionStorage.setItem("seahorse-cart", "{not-json");

    expect(() => initializeHomePrototype()).not.toThrow();
    expect(window.sessionStorage.getItem("seahorse-cart")).toBeNull();
    expect(logError).toHaveBeenCalledOnce();

    logError.mockRestore();
  });
});
