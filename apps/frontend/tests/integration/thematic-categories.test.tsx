import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ProductDto } from "@seahorse/shared";
import InicioPrototype from "@/components/prototypes/home";
import TiendaPrototype from "@/components/prototypes/product-catalog";
import { getProducts } from "@infrastructure/api/http-client";

const CATALOG_ROUTE = "/product-catalog";
const CATALOG_ITEMS_SELECTOR = "#catalog-items-container";
const CATALOG_TITLE_SELECTOR = "#catalog-items-container h3";
const CATEGORY_FILTER_NAME = 'input[name="cat-filter"]';

const CATEGORY_WEDDINGS = "Bodas";
const CATEGORY_HOME = "Hogar";
const CATEGORY_RELIGIOUS = "Imágenes religiosas y vírgenes";
const CATEGORY_VALENTINE = "San Valentín - Amor y amistad";
const CATEGORY_CHRISTMAS = "Navidad";
const CATEGORY_HALLOWEEN = "Halloween";
const CATEGORY_WOMAN = "Día de la mujer/madre";
const CATEGORY_MAN = "Día del hombre/padre";
const CATEGORY_BABIES = "Bebés";
const CATEGORY_BOYS = "Niños";
const CATEGORY_GIRLS = "Niñas";

const SEED_SNAPSHOT_PRODUCTS: ProductDto[] = [
  {
    id: "cuadro-virgen-guadalupe",
    name: "Cuadro Virgen de Guadalupe",
    category: "Cuadros",
    subcategory: ["Imágenes religiosas y vírgenes"],
    price: 120000,
    status: "Disponible",
    description: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/0197345be6c5208dd361de97febfb42531c7f40b63.JPG",
    stock: 2,
    sizes: [
      {
        id: "virgen-20x20",
        size: "20 x 20 cm",
        price: 120000,
        stock: 2,
        framecolors: [{ id: "virgen-blanco", name: "Blanco", hexCode: "#FFFFFF", stock: 2 }],
      },
    ],
  },
  {
    id: "cuadro-corazon",
    name: "Cuadro Corazón",
    category: "Cuadros",
    subcategory: ["San Valentín - Amor y amistad", "Día de la mujer/madre", "Bodas"],
    price: 120000,
    status: "Bajo pedido",
    description: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/01cf20ba5ae58b56de15f51843dfc4d717eb5aa0e7.JPG",
    stock: 0,
    sizes: [
      {
        id: "corazon-20x20",
        size: "20 x 20 cm",
        price: 120000,
        stock: 0,
        framecolors: [],
      },
    ],
  },
  {
    id: "florero-escultorico",
    name: "Florero Escultórico",
    category: "Cemento blanco",
    subcategory: ["Hogar"],
    price: 30000,
    status: "Disponible",
    description:
      "7 cm diametro mayor y 10 cm de alto. Perfecto para decorar cualquier espacio.",
    imgDesc: "7 cm diametro mayor y 10 cm de alto. Perfecto para decorar cualquier espacio.",
    imageUrl: "images/Florero.jpeg",
    stock: 1,
    sizes: [
      {
        id: "florero-estandar",
        size: "Estándar",
        price: 30000,
        stock: 1,
        framecolors: [{ id: "florero-blanco", name: "Blanco", hexCode: "#FFFFFF", stock: 5 }],
      },
    ],
  },
  {
    id: "domino",
    name: "Dominó",
    category: "Resina",
    subcategory: ["Hogar", "Dia del Hombre/padre"],
    price: 85000,
    status: "Disponible",
    description: "Set Juego de Dominó Artesanal en resina.",
    imgDesc: "Set Juego de Dominó Artesanal en resina.",
    imageUrl: "images/Domino.JPG",
    stock: 3,
    sizes: [
      {
        id: "domino-estandar",
        size: "Estándar",
        price: 85000,
        stock: 3,
        framecolors: [
          { id: "domino-translucido", name: "Translúcido", hexCode: "#F5F5F5", stock: 0 },
        ],
      },
    ],
  },
];

const PRODUCT_LOVE = "Cuadro Corazón";
const PRODUCT_VIRGEN = "Cuadro Virgen de Guadalupe";
const PRODUCT_VASE = "Florero Escultórico";
const PRODUCT_DOMINO = "Dominó";

const CATEGORIES_WITH_PRODUCTS = [
  CATEGORY_WOMAN,
  CATEGORY_MAN,
  CATEGORY_VALENTINE,
  CATEGORY_WEDDINGS,
  CATEGORY_RELIGIOUS,
  CATEGORY_HOME,
] as const;

const CATEGORIES_WITHOUT_PRODUCTS = [
  CATEGORY_CHRISTMAS,
  CATEGORY_HALLOWEEN,
  CATEGORY_BABIES,
  CATEGORY_BOYS,
  CATEGORY_GIRLS,
] as const;

const ALL_THEMATIC_CASES = [
  {
    category: CATEGORY_CHRISTMAS,
    expectedProducts: [],
    excludedProducts: [PRODUCT_LOVE, PRODUCT_VASE, PRODUCT_VIRGEN, PRODUCT_DOMINO],
  },
  {
    category: CATEGORY_WOMAN,
    expectedProducts: [PRODUCT_LOVE],
    excludedProducts: [PRODUCT_VASE, PRODUCT_VIRGEN, PRODUCT_DOMINO],
  },
  {
    category: CATEGORY_MAN,
    expectedProducts: [PRODUCT_DOMINO],
    excludedProducts: [PRODUCT_LOVE, PRODUCT_VASE, PRODUCT_VIRGEN],
  },
  {
    category: CATEGORY_VALENTINE,
    expectedProducts: [PRODUCT_LOVE],
    excludedProducts: [PRODUCT_VASE, PRODUCT_VIRGEN, PRODUCT_DOMINO],
  },
  {
    category: CATEGORY_HALLOWEEN,
    expectedProducts: [],
    excludedProducts: [PRODUCT_LOVE, PRODUCT_VASE, PRODUCT_VIRGEN, PRODUCT_DOMINO],
  },
  {
    category: CATEGORY_WEDDINGS,
    expectedProducts: [PRODUCT_LOVE],
    excludedProducts: [PRODUCT_VASE, PRODUCT_VIRGEN, PRODUCT_DOMINO],
  },
  {
    category: CATEGORY_BABIES,
    expectedProducts: [],
    excludedProducts: [PRODUCT_LOVE, PRODUCT_VASE, PRODUCT_VIRGEN, PRODUCT_DOMINO],
  },
  {
    category: CATEGORY_RELIGIOUS,
    expectedProducts: [PRODUCT_VIRGEN],
    excludedProducts: [PRODUCT_LOVE, PRODUCT_VASE, PRODUCT_DOMINO],
  },
  {
    category: CATEGORY_HOME,
    expectedProducts: [PRODUCT_VASE, PRODUCT_DOMINO],
    excludedProducts: [PRODUCT_VIRGEN, PRODUCT_LOVE],
  },
] as const;

const DYNAMIC_SUBCATEGORY_CASES = [
  {
    category: CATEGORY_CHRISTMAS,
    subcategory: "Navidad",
    productId: "corona-navidad",
    productName: "Corona Navideña",
    imageUrl: "images/corona-navidad.jpg",
  },
  {
    category: CATEGORY_HALLOWEEN,
    subcategory: "Halloween",
    productId: "portavelas-calabaza",
    productName: "Portavelas Encantado",
    imageUrl: "images/Florero.jpeg",
  },
  {
    category: CATEGORY_BABIES,
    subcategory: "Bebés",
    productId: "cuadro-bebe",
    productName: "Cuadro Bienvenida Bebé",
    imageUrl: "images/01a684720d54dc1d2cea2c0c1486cf69f57f8f3ab0.jpg",
  },
] as const;

function queryThematicImg(container: HTMLElement, category: string): HTMLImageElement | null {
  return container.querySelector<HTMLImageElement>(
    `img[data-thematic-category-img="${category}"]`,
  );
}

describe("Thematic categories <-> Product subcategories integration (TDD)", () => {
  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("shows images only for thematic categories backed by seed.ts products", async () => {
    vi.mocked(getProducts).mockResolvedValueOnce(SEED_SNAPSHOT_PRODUCTS);
    const { container } = render(<InicioPrototype />);

    await waitFor(() => {
      const weddingsImg = queryThematicImg(container, CATEGORY_WEDDINGS);
      expect(weddingsImg).not.toBeNull();
      expect(weddingsImg?.getAttribute("src")).toContain(
        "01cf20ba5ae58b56de15f51843dfc4d717eb5aa0e7",
      );
    });

    for (const activeCategory of CATEGORIES_WITH_PRODUCTS) {
      expect(queryThematicImg(container, activeCategory)).not.toBeNull();
    }

    for (const emptyCategory of CATEGORIES_WITHOUT_PRODUCTS) {
      expect(queryThematicImg(container, emptyCategory)).toBeNull();
    }
  });

  it.each(ALL_THEMATIC_CASES)(
    "displays exact seed.ts products matching subcategories for $category",
    async ({ category, expectedProducts, excludedProducts }) => {
      vi.mocked(getProducts).mockResolvedValueOnce(SEED_SNAPSHOT_PRODUCTS);
      window.history.replaceState(
        null,
        "",
        `${CATALOG_ROUTE}?categoria=${encodeURIComponent(category)}`,
      );

      const { container } = render(<TiendaPrototype />);

      await waitFor(() => {
        const selectedRadio = container.querySelector<HTMLInputElement>(
          `${CATEGORY_FILTER_NAME}[value="${category}"]`,
        );
        expect(selectedRadio?.checked).toBe(true);
      });

      await waitFor(() => {
        const renderedNames = Array.from(
          container.querySelectorAll(CATALOG_TITLE_SELECTOR),
          (item) => item.textContent,
        );
        expect(renderedNames).toEqual(expectedProducts);
      });

      const catalogText = container.querySelector(CATALOG_ITEMS_SELECTOR)?.textContent ?? "";
      for (const excluded of excludedProducts) {
        expect(catalogText).not.toContain(excluded);
      }
    },
  );

  it.each(DYNAMIC_SUBCATEGORY_CASES)(
    "renders dynamic backend product image on Home when a product gains subcategory $subcategory",
    async ({ category, subcategory, productId, productName, imageUrl }) => {
      const dynamicProduct: ProductDto = {
        id: productId,
        name: productName,
        category: "Cuadros",
        subcategory: [subcategory],
        price: 95000,
        status: "Disponible",
        description: `Pieza para ${category}`,
        imgDesc: `Pieza para ${category}`,
        imageUrl,
        stock: 3,
      };

      vi.mocked(getProducts).mockResolvedValueOnce([...SEED_SNAPSHOT_PRODUCTS, dynamicProduct]);
      const { container } = render(<InicioPrototype />);

      await waitFor(() => {
        const dynamicImg = queryThematicImg(container, category);
        expect(dynamicImg).not.toBeNull();
        expect(dynamicImg?.getAttribute("src")).toBe(imageUrl);
      });
    },
  );

  it.each(CATEGORIES_WITH_PRODUCTS)(
    "fails if %s keeps showing a stale image when backend products no longer match its subcategories",
    async (category) => {
      vi.mocked(getProducts).mockResolvedValueOnce([]);
      const { container } = render(<InicioPrototype />);

      await waitFor(() => {
        expect(queryThematicImg(container, category)).toBeNull();
      });
    },
  );

  it("displays dynamic product counts in parentheses for Papelería kawaii and all thematic categories", async () => {
    vi.mocked(getProducts).mockResolvedValueOnce(SEED_SNAPSHOT_PRODUCTS);
    window.history.replaceState(null, "", CATALOG_ROUTE);

    const { container } = render(<TiendaPrototype />);

    await waitFor(() => {
      const homeLabel = container
        .querySelector<HTMLInputElement>(`${CATEGORY_FILTER_NAME}[value="${CATEGORY_HOME}"]`)
        ?.parentElement?.querySelector("span")?.textContent;
      expect(homeLabel).toBe(`${CATEGORY_HOME} (2)`);
    });

    const expectedCounts: Record<string, number> = {
      "Papelería kawaii": 0,
      [CATEGORY_CHRISTMAS]: 0,
      [CATEGORY_WOMAN]: 1,
      [CATEGORY_MAN]: 1,
      [CATEGORY_VALENTINE]: 1,
      [CATEGORY_HALLOWEEN]: 0,
      [CATEGORY_WEDDINGS]: 1,
      [CATEGORY_BABIES]: 0,
      [CATEGORY_RELIGIOUS]: 1,
      [CATEGORY_HOME]: 2,
      [CATEGORY_BOYS]: 0,
      [CATEGORY_GIRLS]: 0,
    };

    for (const [category, count] of Object.entries(expectedCounts)) {
      const labelText = container
        .querySelector<HTMLInputElement>(`${CATEGORY_FILTER_NAME}[value="${category}"]`)
        ?.parentElement?.querySelector("span")?.textContent;
      expect(labelText).toBe(`${category} (${count})`);
    }
  });
});
