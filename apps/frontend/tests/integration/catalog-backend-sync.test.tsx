import { cleanup, render, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ProductDto } from "@seahorse/shared";
import TiendaPrototype from "@/components/prototypes/product-catalog";
import { getProducts } from "@infrastructure/api/http-client";

const CATALOG_ROUTE = "/product-catalog";
const CATALOG_ITEMS_SELECTOR = "#catalog-items-container";
const DETAIL_TITLE_SELECTOR = "#detail-title";
const DETAIL_PRICE_SELECTOR = "#detail-price";
const DETAIL_DESC_SELECTOR = "#detail-description";
const DETAIL_SIZES_SELECTOR = "#detail-sizes";
const DETAIL_COLORS_SELECTOR = "#detail-colors";
const UNAVAILABLE_PRODUCT_TITLE = "Producto no disponible";
const COLOR_WHITE = "Blanco";
const CATEGORY_PAPER_ART = "Arte en papel";
const STALE_PRODUCT_SIZE = "99 x 99 cm";
const STALE_PRODUCT_PRICE = 999000;
const STALE_PRICE_LABEL = "$999.000 COP";

const DB_SNAPSHOT_PRODUCTS: ProductDto[] = [
  {
    id: "cuadro-virgen-guadalupe",
    name: "Cuadro Virgen de Guadalupe",
    category: CATEGORY_PAPER_ART,
    subcategory: ["Cuadro", "Religioso", "Virgen"],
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
        framecolors: [{ id: "virgen-blanco", name: COLOR_WHITE, hexCode: "#FFFFFF", stock: 2 }],
      },
    ],
  },
  {
    id: "cuadro-corazon",
    name: "Cuadro Amor",
    category: CATEGORY_PAPER_ART,
    subcategory: ["Cuadro", "Amor", "Regalo"],
    price: 140000,
    status: "Bajo pedido",
    description: "Cuadro Amor. Arte en papel varios tamaños con marco en MDF.",
    imgDesc: "Cuadro Amor. Arte en papel varios tamaños con marco en MDF.",
    imageUrl: "images/01cf20ba5ae58b56de15f51843dfc4d717eb5aa0e7.JPG",
    stock: 4,
    sizes: [
      {
        id: "amor-20x25",
        size: "20 x 25 cm",
        price: 140000,
        stock: 4,
        framecolors: [
          { id: "amor-blanco", name: COLOR_WHITE, hexCode: "#FFFFFF", stock: 2 },
          { id: "amor-madera", name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "florero-escultorico",
    name: "Florero Escultórico",
    category: "Cemento blanco",
    subcategory: ["Florero", "Decoración", "Cemento"],
    price: 380000,
    status: "Personalizable",
    description:
      "Handcrafted sculptural arch vase made of white cast concrete holding delicate dried lavender stems.",
    imgDesc:
      "Handcrafted sculptural arch vase made of white cast concrete holding delicate dried lavender stems.",
    imageUrl:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBIRHsNj0FbSzjKSr8PQhpn6jOMnEbKMJFYjxR_7SPgXTqxdFjhon4d0j6HsYtakuFKECaO1_rmRiNOA9gO5fgYImCQrMO9a8pvGE851WYCIkqxIj_RYdnXpKP-3Vse3UAltvHw0KgcmU16ng9CZ900JgWxYWx61mOUdSzSZ6THNQrs20SiVshzSCwlGD8pzkSFUjiVGdu0AWOicVhUBpKCn9CkoqcarCEHmVdEDL0",
    stock: 5,
    sizes: [
      {
        id: "florero-estandar",
        size: "Estándar",
        price: 380000,
        stock: 5,
        framecolors: [{ id: "florero-blanco", name: COLOR_WHITE, hexCode: "#FFFFFF", stock: 5 }],
      },
    ],
  },
  {
    id: "domino",
    name: "Dominó",
    category: "Resina",
    subcategory: ["Juego", "Resina", "Hogar"],
    price: 120000,
    status: "Agotado",
    description: "Set Juego de Dominó Artesanal en resina.",
    imgDesc: "Set Juego de Dominó Artesanal en resina.",
    imageUrl: "images/Domino.JPG",
    stock: 0,
    sizes: [
      {
        id: "domino-estandar",
        size: "Estándar",
        price: 120000,
        stock: 0,
        framecolors: [
          { id: "domino-translucido", name: "Translúcido", hexCode: "#F5F5F5", stock: 0 },
        ],
      },
    ],
  },
];

function formatCopLabel(price: number): string {
  return `$${price.toLocaleString("es-CO")} COP`;
}

describe("Frontend <-> Database Catalog Sync (TDD)", () => {
  afterEach(() => {
    cleanup();
    window.sessionStorage.clear();
    window.history.replaceState(null, "", "/");
  });

  it("renders the exact name, description, price, size, and framecolors for all database products", async () => {
    vi.mocked(getProducts).mockResolvedValueOnce(DB_SNAPSHOT_PRODUCTS);
    window.history.replaceState(null, "", CATALOG_ROUTE);

    const { container } = render(<TiendaPrototype />);

    await waitFor(() => {
      expect(container.querySelectorAll(`${CATALOG_ITEMS_SELECTOR} h3`)).toHaveLength(
        DB_SNAPSHOT_PRODUCTS.length,
      );
    });

    const catalogContainer = container.querySelector(CATALOG_ITEMS_SELECTOR);
    for (const product of DB_SNAPSHOT_PRODUCTS) {
      const primarySize = product.sizes?.[0];
      const colorNames = primarySize?.framecolors?.map((c) => c.name).join(", ") ?? "";

      expect(catalogContainer?.textContent).toContain(product.name);
      expect(catalogContainer?.textContent).toContain(product.description);
      expect(catalogContainer?.textContent).toContain(`$${product.price.toLocaleString("es-CO")}`);
      if (primarySize) {
        expect(catalogContainer?.textContent).toContain(`${primarySize.size} (${colorNames})`);
      }
    }
  });

  it.each(DB_SNAPSHOT_PRODUCTS)(
    "displays exact database values in detail view for $id",
    async (product) => {
      vi.mocked(getProducts).mockResolvedValueOnce(DB_SNAPSHOT_PRODUCTS);
      window.history.replaceState(null, "", `${CATALOG_ROUTE}?producto=${product.id}`);

      const { container } = render(<TiendaPrototype />);

      await waitFor(() => {
        expect(container.querySelector(DETAIL_TITLE_SELECTOR)?.textContent).toBe(product.name);
      });

      const expectedPriceLabel = formatCopLabel(product.price);
      const primarySize = product.sizes?.[0];

      expect(container.querySelector(DETAIL_PRICE_SELECTOR)?.textContent).toBe(expectedPriceLabel);
      expect(container.querySelector(DETAIL_DESC_SELECTOR)?.textContent).toBe(product.description);
      if (primarySize) {
        expect(container.querySelector(DETAIL_SIZES_SELECTOR)?.textContent).toContain(
          primarySize.size,
        );
        expect(container.querySelector(DETAIL_SIZES_SELECTOR)?.textContent).toContain(
          expectedPriceLabel,
        );
        for (const color of primarySize.framecolors ?? []) {
          expect(container.querySelector(DETAIL_COLORS_SELECTOR)?.textContent).toContain(
            color.name,
          );
        }
      }
    },
  );

  it("shows an explicit unavailable state instead of staying on Cargando... when the backend fails", async () => {
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => undefined);
    vi.mocked(getProducts).mockRejectedValueOnce(new Error("Backend unreachable"));
    window.history.replaceState(
      null,
      "",
      `${CATALOG_ROUTE}?producto=${DB_SNAPSHOT_PRODUCTS[0].id}`,
    );

    const { container } = render(<TiendaPrototype />);

    await waitFor(
      () => {
        expect(container.querySelector(DETAIL_TITLE_SELECTOR)?.textContent).toBe(
          UNAVAILABLE_PRODUCT_TITLE,
        );
      },
      { timeout: 500 },
    );

    consoleErrorSpy.mockRestore();
  });

  it.each(DB_SNAPSHOT_PRODUCTS)(
    "fails if stale cached product values remain after database updates for $id",
    async (product) => {
      const staleSnapshot: ProductDto[] = DB_SNAPSHOT_PRODUCTS.map((item) =>
        item.id !== product.id
          ? item
          : {
              ...item,
              price: STALE_PRODUCT_PRICE,
              sizes: [
                {
                  id: `${item.id}-stale-size`,
                  size: STALE_PRODUCT_SIZE,
                  price: STALE_PRODUCT_PRICE,
                  stock: 1,
                  framecolors: [
                    { id: `${item.id}-stale-color`, name: COLOR_WHITE, hexCode: "#FFFFFF", stock: 1 },
                  ],
                },
              ],
            },
      );

      vi.mocked(getProducts)
        .mockResolvedValueOnce(staleSnapshot)
        .mockResolvedValueOnce(DB_SNAPSHOT_PRODUCTS);

      window.history.replaceState(null, "", `${CATALOG_ROUTE}?producto=${product.id}`);

      const firstRender = render(<TiendaPrototype />);
      await waitFor(() => {
        expect(firstRender.container.querySelector(DETAIL_PRICE_SELECTOR)?.textContent).toBe(
          STALE_PRICE_LABEL,
        );
      });
      firstRender.unmount();

      const expectedPriceLabel = formatCopLabel(product.price);
      const expectedSize = product.sizes?.[0]?.size ?? "";

      const secondRender = render(<TiendaPrototype />);
      await waitFor(() => {
        expect(secondRender.container.querySelector(DETAIL_PRICE_SELECTOR)?.textContent).toBe(
          expectedPriceLabel,
        );
      });

      expect(secondRender.container.querySelector(DETAIL_PRICE_SELECTOR)?.textContent).not.toBe(
        STALE_PRICE_LABEL,
      );
      expect(secondRender.container.querySelector(DETAIL_SIZES_SELECTOR)?.textContent).not.toContain(
        STALE_PRODUCT_SIZE,
      );
      expect(secondRender.container.querySelector(DETAIL_SIZES_SELECTOR)?.textContent).toContain(
        expectedSize,
      );
      expect(secondRender.container.textContent).not.toContain("$185.000 COP");
      expect(secondRender.container.textContent).not.toContain("Mediano (25 x 18 cm)");
      expect(secondRender.container.textContent).not.toContain("Hortensias & Oro");
    },
  );
});
