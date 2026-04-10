"use client";
import Image from "next/image";
import { useState, useMemo, useEffect, Suspense } from "react";
import { motion, AnimatePresence } from "framer-motion";
import products from "@/data/products.json"; // Make sure path matches your JSON
import Link from "next/link";
import { useSearchParams } from "next/navigation";

const CATEGORY_MAP: Record<string, string[]> = {
  "All Products": [],
  Uniforms: [
    "American Football",
    "Baseball",
    "Basketball",
    "Ice Hockey",
    "Lacrosse",
    "Soccer",
    "Vollyball",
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
    "Men Gym Short",
    "Men Gym Rag Top",
    "Gym Singlet Men",
    "Sports Short",
    "Men Gym Tank Top",
    "Sports Trouser",
  ],
  "Women Wear": [
    "Ladies Capri Legging",
    "Ladies Gym Crop Top",
    "Ladies Gym Bra",
    "Women Gym Short",
    "Ladies Long Legging",
    "Women Gym Tank Top",
    "Ladies Yoga Wear",
  ],
  "Training Sets": ["Tracksuit", "Sweatsuit", "Sports Hoodie"],
};

function ProductsContent() {
  const searchParams = useSearchParams();

  const [activeMainCategory, setActiveMainCategory] = useState("All Products");
  const [activeSubCategory, setActiveSubCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // --- URL LISTENER (Catches clicks from Homepage) ---
  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const itemParam = searchParams.get("item");

    if (itemParam) {
      setSearchQuery(itemParam);
    } else if (categoryParam) {
      setSearchQuery(categoryParam);
    }
  }, [searchParams]);

  const handleMainCategoryClick = (mainCat: string) => {
    setActiveMainCategory(mainCat);
    setActiveSubCategory("All");
    setSearchQuery(""); // Clear text search when clicking sidebar
  };

  // --- SMART FILTER LOGIC ---
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // 1. Sidebar Filters
    if (activeMainCategory !== "All Products") {
      const allowedSubCats = CATEGORY_MAP[activeMainCategory];
      filtered = filtered.filter((p) => allowedSubCats.includes(p.category));
    }
    if (activeSubCategory !== "All") {
      filtered = filtered.filter((p) => p.category === activeSubCategory);
    }

    // 2. Search Bar / URL Filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
      // Handles plurals (e.g., if homepage passes "Tracksuits", it matches "Tracksuit")
      const querySingular = query.endsWith("s") ? query.slice(0, -1) : query;

      filtered = filtered.filter((p) => {
        const pName = p.name.toLowerCase();
        const pCat = p.category.toLowerCase();
        const pCode = p["item-code"].toLowerCase();

        return (
          pName.includes(query) ||
          pCat.includes(query) ||
          pCode.includes(query) ||
          pName.includes(querySingular) ||
          pCat.includes(querySingular)
        );
      });
    }

    return filtered;
  }, [activeMainCategory, activeSubCategory, searchQuery]);

  const currentSubCategories =
    activeMainCategory === "All Products"
      ? []
      : CATEGORY_MAP[activeMainCategory];

  return (
    <div className="w-full px-2 sm:px-4 lg:px-6 py-10">
      {/* --- RESPONSIVE HEADING & SEARCH BAR --- */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 px-2 lg:px-0">
        <h1 className="text-3xl md:text-4xl font-extrabold text-brand-dark">
          Products Catalog
        </h1>

        <div className="relative w-full md:w-80 lg:w-96">
          <input
            type="text"
            placeholder="Search by name, category, or code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-navy outline-none shadow-sm transition-all text-brand-dark placeholder-gray-400"
          />
          {/* Search Magnifying Glass Icon */}
          <svg
            className="absolute left-4 top-3.5 w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            ></path>
          </svg>
          {/* Clear Search 'X' Button */}
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-3 w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 hover:text-brand-dark transition-colors"
            >
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* --- LEFT SIDEBAR (Unchanged) --- */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-28 bg-gray-50 p-4 lg:p-5 rounded-xl border border-gray-200">
            <h2 className="text-lg font-bold text-brand-dark mb-4 border-b border-gray-200 pb-2 hidden lg:block">
              Categories
            </h2>

            <ul className="grid grid-cols-2 gap-2 lg:flex lg:flex-col pb-2 lg:pb-0">
              {Object.keys(CATEGORY_MAP).map((mainCat) => (
                <li key={mainCat} className="flex-shrink-0">
                  <button
                    onClick={() => handleMainCategoryClick(mainCat)}
                    className={`w-full text-center lg:text-left px-2 lg:px-4 py-2.5 rounded-lg text-sm lg:text-base font-medium transition-colors duration-200 ${
                      activeMainCategory === mainCat
                        ? "bg-brand-navy text-white shadow-sm"
                        : "text-brand-slate bg-white lg:bg-transparent border lg:border-none border-gray-200 hover:bg-gray-200 hover:text-brand-dark"
                    }`}
                  >
                    {mainCat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* --- RIGHT PRODUCT AREA (Unchanged logic, just integrates search) --- */}
        <div className="flex-1">
          {activeMainCategory !== "All Products" &&
            currentSubCategories.length > 0 && (
              <div className="hidden sm:block mb-8">
                <h3 className="text-sm font-bold tracking-widest text-brand-slate uppercase mb-3">
                  {activeMainCategory} Filters
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveSubCategory("All")}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                      activeSubCategory === "All"
                        ? "bg-brand-dark text-white"
                        : "bg-gray-100 text-brand-slate hover:bg-gray-200"
                    }`}
                  >
                    All {activeMainCategory}
                  </button>

                  {currentSubCategories.map((subCat) => (
                    <button
                      key={subCat}
                      onClick={() => setActiveSubCategory(subCat)}
                      className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                        activeSubCategory === subCat
                          ? "bg-brand-dark text-white"
                          : "bg-gray-100 text-brand-slate hover:bg-gray-200"
                      }`}
                    >
                      {subCat}
                    </button>
                  ))}
                </div>
              </div>
            )}

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-4 lg:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredProducts.map(
                (
                  product,
                  index, // <-- Added 'index' right here!
                ) => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                    key={product.id}
                    className="bg-white border border-gray-200 rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col group"
                  >
                    {/* Fixed the duplicate wrapper! Just one clean div here now. */}
                    <div className="relative aspect-[4/5] w-full bg-[#f3f4f6] overflow-hidden flex-shrink-0">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority={index < 4}
                        className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    <div className="p-4 lg:p-5 flex flex-col flex-grow border-t border-gray-100">
                      <h3 className="text-base lg:text-lg font-bold text-brand-dark mb-1 group-hover:text-brand-navy transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs font-bold tracking-widest text-brand-slate uppercase mb-3">
                        {product.category}
                      </p>
                      <p className="text-xs lg:text-sm text-brand-dark font-mono bg-gray-100 inline-block px-2 py-1 rounded w-max">
                        Code: {product["item-code"]}
                      </p>

                      <div className="flex-grow"></div>

                      {/* Pre-wired Request Quote Link */}
                      <Link
                        href={`/contact?item=${product["item-code"]}`}
                        className="mt-4 block w-full"
                      >
                        <motion.button
                          whileTap={{ scale: 0.95 }}
                          className="w-full bg-transparent border-2 border-brand-navy text-brand-navy font-bold py-2.5 px-4 rounded hover:bg-brand-navy hover:text-white active:bg-brand-navy active:text-white transition-colors duration-300"
                        >
                          Request Quote
                        </motion.button>
                      </Link>
                    </div>
                  </motion.div>
                ),
              )}
            </AnimatePresence>
          </motion.div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 bg-gray-50 rounded-xl border border-gray-200 mt-6">
              <p className="text-brand-slate text-lg mb-4">
                No products found matching your search.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="text-brand-navy font-bold underline hover:text-blue-800"
              >
                Clear Search
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Wrap in Suspense because of useSearchParams
export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-xl font-bold text-brand-dark">
          Loading Catalog...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
