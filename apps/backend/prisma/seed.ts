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
      {
        size: "25 x 25 cm",
        price: 180000,
        stock: 0,
        framecolors: [
          /*{ name: "Dorado", hexCode: "#D4AF37", stock: 3 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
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
    imgDesc: "7 cm diametro mayor y 10 cm de alto. Perfecto para decorar cualquier espacio.",
    imageUrl: "images/Florero.jpeg",
    stock: 1 /*Revisar stock*/,
    sizes: [
      {
        size: "Estándar",
        price: 30000,
        stock: 1,
        framecolors: [{ name: "Blanco", hexCode: "#FFFFFF", stock: 1 }],
      },
    ],
  },
  {
    id: "florero-brisa",
    name: "Florero Brisa",
    category: "Cemento blanco",
    subcategory: ["Hogar"],
    status: "Disponible",
    imgDesc: "4,8 cm cm diametro mayor y 9,5 cm de alto. Ideal para aportar un toque de frescura y elegancia a cualquier espacio.",
    imageUrl: "images/florero_brisa.jpeg",
    stock: 1 /*Revisar stock*/,
    sizes: [
      {
        size: "Estándar",
        price: 30000,
        stock: 1,
        framecolors: [{ name: "Celeste", hexCode: "#bee6f6ff", stock: 1 }],
      },
    ],
  },
  {
    id: "portavelas-coral",
    name: "Portavelas Coral Blanco",
    category: "Cemento Blanco",
    subcategory: ["Hogar"],
    status: "Disponible",
    imgDesc: "18 cm largo, 9,5 cm ancho y 2 cm de alto. Ideal para crear ambientes acogedores y aportar un toque de serenidad a tus espacios.",
    imageUrl: "images/portavelas_alargado_blanco.jpeg",
    stock: 1 /*Revisar stock*/,
    sizes: [
      {
        size: "Estándar",
        price: 25000,
        stock: 1,
        framecolors: [{ name: "Blanco", hexCode: "#ffffffff", stock: 1 }],
      },
    ],
  },
  {
    id: "portavelas-coral-2tonos",
    name: "Portavelas Coral en 2 tonos",
    category: "Cemento Blanco",
    subcategory: ["Hogar"],
    status: "Disponible",
    imgDesc: "18 cm largo, 9,5 cm ancho y 2 cm de alto. Ideal para crear ambientes acogedores y aportar un toque de serenidad a tus espacios.",
    imageUrl: "images/portavelas_alargado.jpeg",
    stock: 1 /*Revisar stock*/,
    sizes: [
      {
        size: "Estándar",
        price: 25000,
        stock: 1,
        framecolors: [{ name: "Blanco-lila", hexCode: "#f5e0f2ff", stock: 1 }],
      },
    ],
  },
  {
    id: "portavelas-coral-playa",
    name: "Portavelas Coral Playa",
    category: "Resina",
    subcategory: ["Hogar"],
    status: "Disponible",
    imgDesc: "18 cm largo, 9,5 cm ancho y 2 cm de alto. Ideal para crear ambientes acogedores y alegres a tus espacios.",
    imageUrl: "images/portavelas_alargado_2.jpeg",
    stock: 1 /*Revisar stock*/,
    sizes: [
      {
        size: "Estándar",
        price: 25000,
        stock: 1,
        framecolors: [{ name: "Amarillo-violeta", hexCode: "#f5dd25ff", stock: 1 }],
      },
    ],
  },
  {
    id: "portavelas-torre-estrellas",
    name: "Portavelas Torre de Estrellas",
    category: "Resina",
    subcategory: ["Hogar"],
    status: "Disponible",
    imgDesc: "6 cm diámetro exterior, 4 cm diámetro interior y 2,5 cm de alto. Ideal para decorar una mesa de noche o para regalar a alguien que ame lo delicado y lo brillante.",
    imageUrl: "images/portavelas_cilindrico.jpeg",
    stock: 1 /*Revisar stock*/,
    sizes: [
      {
        size: "Estándar",
        price: 15000,
        stock: 1,
        framecolors: [{ name: "Gris-amarillo", hexCode: "#f4f2e9ff", stock: 1 }],
      },
    ],
  },
  {
    id: "domino",
    name: "Dominó",
    category: "Resina",
    subcategory: ["Hogar", "Día del hombre/padre"],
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
      },
    ],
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
        price: 60000 /*precio tentativo por verificar*/,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //{ name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "cuadro-virgen-fatima",
    name: "Cuadro Virgen de Fátima",
    category: "Cuadros",
    subcategory: ["Imágenes religiosas y vírgenes"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/01a3bf1b598af3069e5b2b46fd713f64ef6ff0bb7f.jpg",
    stock: 0,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 120000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //{ name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
      {
        size: "25 x 25 cm",
        price: 180000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //{ name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "cuadro-elmo-personalizado",
    name: "Cuadro Elmo Personalizado",
    category: "Cuadros",
    subcategory: ["Bebés", "Niños"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, letras en resina, tamaño 25 x 25 cm, marco en MDF.",
    imageUrl: "images/01a238b3ae6c3316868c7a721ace9ccde78d74ec31.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 200000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
           { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-pequeño-soñar",
    name: "Cuadro pequeño Soñar",
    category: "Cuadros",
    subcategory: ["Niñas", "Día de la mujer/madre"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, tamaño 10 x 15 cm, marco en MDF.",
    imageUrl: "images/01ad9a047fd8ac55b4bf46659e61e263b6db4d9d90.JPG",
    stock: 0,
    sizes: [
      {
        size: "10 x 15 cm",
        price: 60000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-pequeño-motivos-florecer",
    name: "Cuadro pequeño Motivos Florecer",
    category: "Cuadros",
    subcategory: ["Niñas", "Día de la mujer/madre"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, tamaño 10 x 15 cm, marco en MDF.",
    imageUrl: "images/Motivos_florecer_peq.JPEG",
    stock: 0,
    sizes: [
      {
        size: "10 x 15 cm",
        price: 60000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-mariposa",
    name: "Cuadro Mariposa",
    category: "Cuadros",
    subcategory: ["Niñas", "Día de la mujer/madre", "Hogar"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, tamaño 20 x 20 cm, marco en MDF.",
    imageUrl: "images/017a8db2d111c319be532d66556ab01dcbafa7644b.JPG",
    stock: 0,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 120000,   //Precio por verificar
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-mariposa-personalizado",
    name: "Cuadro Mariposa Personalizado",
    category: "Cuadros",
    subcategory: ["Niñas", "Día de la mujer/madre"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, tamaño 20 x 20 cm, marco en MDF.",
    imageUrl: "images/01afae1e8825d6ea4a950441ef4992fa0c822a8266.JPG",
    stock: 0,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 150000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-nombre-personalizado",
    name: "Cuadro Nombre Personalizado",
    category: "Cuadros",
    subcategory: ["Niñas", "Día de la mujer/madre"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, tamaño 25 x 25 cm, marco en MDF.",
    imageUrl: "images/01b4e0255479741e9410004894fc60765da30c24d2.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 180000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-foto-mensaje-personalizado",
    name: "Cuadro Foto y Mensaje Personalizado",
    category: "Cuadros",
    subcategory: ["Niñas", "Día de la mujer/madre"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, tamaño 25 x 25 cm, marco en MDF.",
    imageUrl: "images/01b14a70d2641065985790dc8ff05e04ad9a597164.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 140000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-foto-mensaje-personalizado-2",
    name: "Cuadro Foto y Mensaje Personalizado 2",
    category: "Cuadros",
    subcategory: ["Niñas", "Día de la mujer/madre"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, tamaño 25 x 25 cm, marco en MDF.",
    imageUrl: "images/01e2ee3a148c9f9c6ea50745204de4a77bf543ef51.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 170000,
        stock: 0,
        framecolors: [
          /* { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
          { name: "Madera Natural", hexCode: "#A67B5B", stock: 2 },*/
        ],
      },
    ],
  },
  {
    id: "cuadro-virgen-medalla-milagrosa",
    name: "Cuadro Virgen de la Medalla Milagrosa",
    category: "Cuadros",
    subcategory: ["Imágenes religiosas y vírgenes"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/01b88d3809d5d0ad1be3a6e8df6f7b5df62fe561b3.JPG",
    stock: 0,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 135000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          // { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "cuadro-virgen",
    name: "Cuadro Virgen",
    category: "Cuadros",
    subcategory: ["Imágenes religiosas y vírgenes"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/01c3f8e3c742cbc05f139995f2290c52564f4dd8c9.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 135000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          // { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "cuadro-sagrada-familia",
    name: "Cuadro Sagrada Familia",
    category: "Cuadros",
    subcategory: ["Imágenes religiosas y vírgenes", "Navidad"],
    status: "Disponible",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF, ideal para decoración navideña.",
    imageUrl: "images/018065b6fee093d3bf740e4a3250b96b06dccd7294.JPG",
    stock: 1,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 120000,
        stock: 1,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          // { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "recordatorio-personalizado",
    name: "Recordatorio Personalizado",
    category: "Cuadros",
    subcategory: ["Hogar"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/01caabf979f20f8b3072137c2a0585b53d26367ece.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 200000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //{ name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "cuadro-luna-personalizado",
    name: "Cuadro Luna Personalizado",
    category: "Cuadros",
    subcategory: ["Bebés", "Niñas", "Día de la mujer/madre"],
    status: "Bajo pedido",
    imgDesc: "Arte con flores de papel, varios tamaños con marco en MDF.",
    imageUrl: "images/01cfb78f1b90d96240007da42e62b0c069256d36a0.JPG",
    stock: 0,
    sizes: [
      {
        size: "20 x 20 cm",
        price: 135000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //  { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "cuadro-castillo-harry-potter",
    name: "Cuadro Castillo Harry Potter",
    category: "Cuadros",
    subcategory: ["Niñas", "Niños", "Día de la mujer/madre", "Día del hombre/padre", "Halloween"],
    status: "Bajo pedido",
    imgDesc: "Arte de varios planos en papel, tamaño 25 x 25 cm con marco en MDF.",
    imageUrl: "images/01c67f460b48f920bb997e59ff320d3bb0ec76c85f.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 220000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //  { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
  },
  {
    id: "cuadro-boda-personalizado",
    name: "Cuadro Boda Personalizado",
    category: "Cuadros",
    subcategory: ["Bodas", "Hogar"],
    status: "Bajo pedido",
    imgDesc: "Arte de varios planos en papel, tamaño 25 x 25 cm con marco en MDF.",
    imageUrl: "images/018e611ee86d94f05d6cee1e18e975a7b0b22cf1ed.JPG",
    stock: 0,
    sizes: [
      {
        size: "25 x 25 cm",
        price: 160000,
        stock: 0,
        framecolors: [
          // { name: "Dorado", hexCode: "#D4AF37", stock: 4 },
          //  { name: "Blanco", hexCode: "#FFFFFF", stock: 2 },
        ],
      },
    ],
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
