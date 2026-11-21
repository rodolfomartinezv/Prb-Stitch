import "dotenv/config";
import { getPrismaClient } from "../src/infrastructure/db/prisma.js";

const INITIAL_PRODUCTS = [
  {
    id: "cuadro-virgen-guadalupe",
    name: "Cuadro Virgen de Guadalupe",
    category: "Cuadros",
    subcategory: ["Imágenes religiosas y vírgenes"],
    status: "Disponible",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/0197345be6c5208dd361de97febfb42531c7f40b63.JPG",
    stock: 2,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 120000,
        stock: 2,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
      /*
      {
        size: "30 x 40 cm",
        price: 210000,
        stock: 5,
        framecolors: [
          { name: "Dorado", hexCode: "#D4AF37", stock: 3 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },
        ],
      },
      {
        size: "50 x 70 cm",
        price: 320000,
        stock: 2,
        framecolors: [{ name: "Dorado", hexCode: "#D4AF37", stock: 2 }],
      },
      */
    ],
  },
  {
    id: "cuadro-corazon",
    name: "Cuadro Corazón",
    category: "Cuadros",
    subcategory: ["San Valentín - Amor y amistad", "Día de la mujer/madre", "Bodas"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/01cf20ba5ae58b56de15f51843dfc4d717eb5aa0e7.JPG",
    stock: 0,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 120000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
           { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "florero-escultorico",
    name: "Florero Escultórico",
    category: "Cemento blanco",
    subcategory: ["Hogar"],
    status: "Disponible",
    imgDesc:
      "7 cm diametro mayor y 10 cm de alto. Perfecto para decorar cualquier espacio.",
    imageUrl:
      "images/Florero.jpeg",
    stock: 1, /*Revisar stock*/
    sizes: [
      {
        size: "Estándar",
        price: 30000,
        stock: 1,
        framecolors: [{ name: "Blanco", hexCode: "#FFFFFF", stock: 5 }],
      },
    ],
  },
  {
    id: "domino",
    name: "Dominó",
    category: "Resina",
    subcategory: ["Hogar", "Dia del Hombre/padre"],
    status: "Disponible",
    imgDesc: "Set Juego de Dominó Artesanal en resina.",
    imageUrl: "images/Domino.JPG",
    stock: 3,
    sizes: [
      {
        size: "Estándar",
        price: 85000,
        stock: 3,
        framecolors: [{ name: "Translúcido", hexCode: "#F5F5F5", stock: 0 }],
      }],
  },
  {
    id: "peluche-personalizable",
    name: "Peluche personalizable",
    category: "Estampados",
    subcategory: ["Bebés"],
    status: "Bajo pedido",
    imgDesc: "Peluche con estampado personalizado, 25 cm de alto",
    imageUrl: "images/01a684720d54dc1d2cea2c0c1486cf69f57f8f3ab0.jpg",
    stock: 0,
    sizes: [
      {
        size: "25 cm",
        price: 60000, /*precio tentativo por verificar*/
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //{ name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      }],
  },
];

async function main(): Promise<void> {
  const prisma = getPrismaClient();
  const activeIds = INITIAL_PRODUCTS.map((product) => product.id);

  await prisma.product.deleteMany({
    where: {
      id: { notIn: activeIds },
    },
  });

  for (const product of INITIAL_PRODUCTS) {
    const { sizes = [], ...productData } = product;

    await prisma.product.upsert({
      where: { id: productData.id },
      update: productData,
      create: productData,
    });

    const activeSizes = sizes.map((variant) => variant.size);
    await prisma.productSize.deleteMany({
      where: {
        productId: productData.id,
        size: { notIn: activeSizes },
      },
    });

    for (const variant of sizes) {
      const { framecolors = [], ...sizeData } = variant;

      const savedSize = await prisma.productSize.upsert({
        where: {
          productId_size: {
            productId: productData.id,
            size: sizeData.size,
          },
        },
        update: {
          price: sizeData.price,
          stock: sizeData.stock,
        },
        create: {
          productId: productData.id,
          size: sizeData.size,
          price: sizeData.price,
          stock: sizeData.stock,
        },
      });

      const activeColors = framecolors.map((color) => color.name);
      await prisma.productColor.deleteMany({
        where: {
          productSizeId: savedSize.id,
          name: { notIn: activeColors },
        },
      });

      for (const color of framecolors) {
        await prisma.productColor.upsert({
          where: {
            productSizeId_name: {
              productSizeId: savedSize.id,
              name: color.name,
            },
          },
          update: {
            hexCode: color.hexCode,
            stock: color.stock,
          },
          create: {
            productSizeId: savedSize.id,
            name: color.name,
            hexCode: color.hexCode,
            stock: color.stock,
          },
        });
      }
    }
  }

  console.log(`Seeded ${INITIAL_PRODUCTS.length} products into Neon PostgreSQL.`);
  await prisma.$disconnect();
}

main().catch((err) => {
  console.error("Failed to seed database:", err);
  process.exit(1);
});
