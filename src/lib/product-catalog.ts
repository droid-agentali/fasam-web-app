export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  "item-code": string;
}

export const CATEGORY_MAP: Record<string, string[]> = {
  "All Products": [],
  Uniforms: [
    "American Football",
    "Baseball",
    "Basketball",
    "Ice Hockey",
    "Lacrosse",
    "Soccer",
    "Volleyball",
    "Rugby",
  ],
  Jackets: [
    "Bomber Jackets",
    "Puffer Jacket",
    "Softshell Jacket",
    "Varsity Jacket",
  ],
  "Casual Wear": [
    "T-Shirt",
    "Polo Shirt",
    "Tracksuit",
    "Sweatsuit",
    "Sports Hoodie",
  ],
  "Fitness Wear (Men)": [
    "Gym Short",
    "Gym Rag Top",
    "Gym Singlet",
    "Sports Short",
    "Gym Tank Top",
    "Sports Trouser",
  ],
  "Women Wear": [
    "Capri Legging",
    "Gym Crop Top",
    "Gym Bra",
    "Gym Short",
    "Long Legging",
    "Gym Tank Top",
    "Yoga Wear",
  ],
  "Training Sets": ["Tracksuit", "Sweatsuit", "Sports Hoodie"],
};

export const CATEGORY_DESCRIPTIONS: Record<string, string> = {
  "All Products":
    "Every category we manufacture as a direct OEM/ODM factory - custom fabric, colors, and branding on every item, with low MOQs for new private label collections.",
  Uniforms:
    "Custom team uniforms for soccer, basketball, baseball, ice hockey, lacrosse, volleyball, rugby, and American football - sublimated to your team colors and logos, made to order.",
  Jackets:
    "Bomber, puffer, softshell, and varsity jackets manufactured to your spec, with your choice of fabric, lining, and custom embroidery or heat-press branding.",
  "Casual Wear":
    "T-shirts, polos, tracksuits, sweatsuits, and sports hoodies produced as private label pieces - your labels, your colors, your branding.",
  "Fitness Wear (Men)":
    "Gym shorts, rag tops, singlets, tank tops, and training trousers built for your brand's private label activewear line.",
  "Women Wear":
    "Leggings, crop tops, sports bras, shorts, and yoga wear manufactured as private label activewear for women's fitness and athleisure brands.",
  "Training Sets":
    "Matching tracksuit, sweatsuit, and hoodie sets produced as coordinated training kits for teams and private label brands.",
};

export function matchesSubCategory(
  productCat: string,
  subCat: string,
  mainCat: string,
  itemCode?: string,
): boolean {
  if (itemCode) {
    const codeUpper = itemCode.toUpperCase();
    if (
      mainCat === "Fitness Wear (Men)" &&
      (codeUpper.startsWith("FI-WS") ||
        codeUpper.startsWith("FI-WT") ||
        codeUpper.startsWith("FI-CT") ||
        codeUpper.startsWith("FI-GB") ||
        codeUpper.startsWith("FI-CL") ||
        codeUpper.startsWith("FI-LL") ||
        codeUpper.startsWith("FI-YW"))
    ) {
      return false;
    }
    if (
      mainCat === "Women Wear" &&
      (codeUpper.startsWith("FI-GS") ||
        codeUpper.startsWith("FI-MT") ||
        codeUpper.startsWith("FI-RT") ||
        codeUpper.startsWith("FI-SM") ||
        codeUpper.startsWith("FI-SR") ||
        codeUpper.startsWith("FI-TR"))
    ) {
      return false;
    }
  }

  if (subCat === "All") return true;
  const p = (productCat || "").toLowerCase().trim();
  const s = (subCat || "").toLowerCase().trim();

  if (p === s) return true;

  if (p.includes(s) || s.includes(p)) {
    if (
      mainCat === "Fitness Wear (Men)" &&
      p.includes("women") &&
      !p.includes("men")
    ) {
      return false;
    }
    if (
      mainCat === "Women Wear" &&
      p.includes("men") &&
      !p.includes("women")
    ) {
      return false;
    }
    return true;
  }

  return false;
}

export function matchesMainCategory(
  productCat: string,
  mainCat: string,
  itemCode?: string,
): boolean {
  if (mainCat === "All Products") return true;
  const allowedSubCats = CATEGORY_MAP[mainCat] || [];
  return allowedSubCats.some((subCat) =>
    matchesSubCategory(productCat, subCat, mainCat, itemCode),
  );
}

/** Finds which top-level catalog category (Uniforms, Jackets, etc.) a product's raw category belongs to. */
export function getMainCategoryForProduct(
  productCat: string,
  itemCode?: string,
): string {
  const mainCat = Object.keys(CATEGORY_MAP).find(
    (key) => key !== "All Products" && matchesMainCategory(productCat, key, itemCode),
  );
  return mainCat ?? "All Products";
}

/** Keyword-rich, guaranteed-unique slug: product name + its unique item-code. */
export function slugifyProduct(product: Pick<Product, "name" | "item-code">): string {
  const namePart = product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
  const codePart = product["item-code"].toLowerCase();
  return `${namePart}-${codePart}`;
}

export function findProductBySlug<T extends Product>(
  products: T[],
  slug: string,
): T | undefined {
  return products.find((product) => slugifyProduct(product) === slug);
}


