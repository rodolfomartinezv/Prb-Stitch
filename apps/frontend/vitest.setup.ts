import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";
import type { ProductDto } from "@seahorse/shared";

const TEST_BACKEND_PRODUCTS: ProductDto[] = [
  {
    id: "cuadro-virgen-guadalupe",
    name: "Cuadro Virgen de Guadalupe",
    category: "Arte en papel",
    subcategory: ["Cuadro", "Religioso", "Virgen"],
<<<<<<< HEAD
    price: 120000,
    status: "Disponible",
    description: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
=======
    price: 140000,
    status: "Disponible",
    description: "Cuadro Virgen de Guadalupe. Arte en papel varios tamaños con marco en MDF.",
    imgDesc: "Cuadro Virgen de Guadalupe. Arte en papel varios tamaños con marco en MDF.",
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
    imageUrl: "images/0197345be6c5208dd361de97febfb42531c7f40b63.JPG",
    stock: 2,
    sizes: [
      {
<<<<<<< HEAD
        id: "virgen-20x20",
        size: "20 x 20 cm",
        price: 120000,
=======
        id: "virgen-25x25",
        size: "25 x 25 cm",
        price: 140000,
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
        stock: 2,
        framecolors: [{ id: "color-blanco", name: "Blanco", hexCode: "#FFFFFF", stock: 2 }],
      },
    ],
  },
  {
<<<<<<< HEAD
    id: "cuadro-corazon",
=======
    id: "cuadro-amor",
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
    name: "Cuadro Amor",
    category: "Arte en papel",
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
<<<<<<< HEAD
        framecolors: [
          { id: "amor-blanco", name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { id: "amor-madera", name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },
        ],
=======
        framecolors: [{ id: "amor-blanco", name: "Blanco", hexCode: "#FFFFFF", stock: 2 }],
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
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
<<<<<<< HEAD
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
        framecolors: [{ id: "florero-blanco", name: "Blanco", hexCode: "#FFFFFF", stock: 5 }],
      },
    ],
=======
    description: "Moldeado a mano en cemento blanco de alta densidad y acabado satinado.",
    imgDesc: "Handcrafted sculptural arch vase made of white cast concrete.",
    imageUrl: "images/florero.JPG",
    stock: 5,
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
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
<<<<<<< HEAD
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
=======
>>>>>>> c51b600abfb0cf6e2da104660a17f05ed233821c
  },
];

vi.mock("@infrastructure/api/http-client", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@infrastructure/api/http-client")>();
  return {
    ...actual,
    getProducts: vi.fn().mockResolvedValue(TEST_BACKEND_PRODUCTS),
  };
});

// Limpieza automática del DOM después de cada test de componentes
afterEach(() => {
  cleanup();
});
