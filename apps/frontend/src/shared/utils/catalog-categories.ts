function normalizeCategoryText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
}

export const THEMATIC_CATEGORIES = [
  {
    name: "Navidad",
    description: "Detalles especiales para compartir la magia de Navidad.",
    icon: "celebration",
    backgroundClass: "bg-[#FBE9E7]",
    iconClass: "text-[#B7473D]",
    imageUrl: null,
    matchSubcategories: ["Navidad"],
  },
  {
    name: "Día de la mujer/madre",
    description: "Regalos y creaciones para celebrar a mujeres especiales.",
    icon: "woman",
    backgroundClass: "bg-[#FCE7F3]",
    iconClass: "text-[#C65F9B]",
    imageUrl: "images/01cf20ba5ae58b56de15f51843dfc4d717eb5aa0e7.jpg",
    matchSubcategories: ["Día de la mujer/madre", "Día de la mujer", "Mujer"],
  },
  {
    name: "Día del hombre/padre",
    description: "Ideas de autor para celebrar y sorprender.",
    icon: "man",
    backgroundClass: "bg-[#E3F0F5]",
    iconClass: "text-[#39758A]",
    imageUrl: "images/domino.jpg",
    matchSubcategories: ["Día del hombre/padre", "Día del hombre", "Hombre"],
  },
  {
    name: "San Valentín - Amor y amistad",
    description: "Detalles para celebrar el amor y la amistad.",
    icon: "favorite",
    backgroundClass: "bg-[#FCE4EC]",
    iconClass: "text-[#C34E71]",
    imageUrl: "images/01cf20ba5ae58b56de15f51843dfc4d717eb5aa0e7.jpg",
    matchSubcategories: ["San Valentín - Amor y amistad", "Amor"],
  },
  {
    name: "Halloween",
    description: "Creaciones originales para una temporada encantada.",
    icon: "nightlight",
    backgroundClass: "bg-[#EEE5F6]",
    iconClass: "text-[#7851A9]",
    imageUrl: null,
    matchSubcategories: ["Halloween"],
  },
  {
    name: "Bodas",
    description: "Recuerdos y detalles para celebrar momentos únicos.",
    icon: "diamond",
    backgroundClass: "bg-[#F4EFE7]",
    iconClass: "text-[#9B7A43]",
    imageUrl: "images/01cf20ba5ae58b56de15f51843dfc4d717eb5aa0e7.jpg",
    matchSubcategories: ["Bodas"],
  },
  {
    name: "Bebés",
    description: "Detalles tiernos para dar la bienvenida a nuevas historias.",
    icon: "child_care",
    backgroundClass: "bg-[#E5F4F1]",
    iconClass: "text-[#4A8C80]",
    imageUrl: null,
    matchSubcategories: ["Bebés"],
  },
  {
    name: "Imágenes religiosas y vírgenes",
    description: "Piezas de inspiración religiosa hechas con dedicación.",
    icon: "church",
    backgroundClass: "bg-[#EAEAF5]",
    iconClass: "text-[#5F6597]",
    imageUrl: "images/0197345be6c5208dd361de97febfb42531c7f40b63.jpg",
    matchSubcategories: ["Imágenes religiosas y vírgenes", "Religioso", "Virgen"],
  },
  {
    name: "Hogar",
    description: "Piezas artesanales para decorar y dar calidez a tus espacios.",
    icon: "home",
    backgroundClass: "bg-[#E8F0E8]",
    iconClass: "text-[#4D7856]",
    imageUrl: "images/Florero.jpeg",
    matchSubcategories: ["Hogar", "Decoración", "Florero"],
  },
  {
    name: "Niños",
    description: "Creaciones y detalles artesanales pensados para niños.",
    icon: "boy",
    backgroundClass: "bg-[#E3F2FD]",
    iconClass: "text-[#2E6EA6]",
    imageUrl: null,
    matchSubcategories: ["Niños"],
  },
  {
    name: "Niñas",
    description: "Creaciones y detalles artesanales pensados para niñas.",
    icon: "girl",
    backgroundClass: "bg-[#FCE4EC]",
    iconClass: "text-[#C25486]",
    imageUrl: null,
    matchSubcategories: ["Niñas"],
  },
] as const;

export function matchesThematicCategory(
  categoryName: string,
  productSubcategories: readonly string[] = [],
): boolean {
  const category = THEMATIC_CATEGORIES.find(
    (item) => normalizeCategoryText(item.name) === normalizeCategoryText(categoryName),
  );
  if (!category) return false;

  const normalizedSubcategories = new Set(productSubcategories.map(normalizeCategoryText));
  const acceptedKeys = [category.name, ...category.matchSubcategories];
  return acceptedKeys.some((keyword) =>
    normalizedSubcategories.has(normalizeCategoryText(keyword)),
  );
}

export type ThematicCategory = (typeof THEMATIC_CATEGORIES)[number];
export type CatalogCategorySlug = string;
