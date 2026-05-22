"use client";
import Image from "next/image";
import { useState, useMemo, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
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

export default function ProductsClientWrapper({
  initialProducts,
}: {
  initialProducts: any[];
}) {
  const searchParams = useSearchParams();
  const [activeMainCategory, setActiveMainCategory] = useState("All Products");
  const [activeSubCategory, setActiveSubCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    const categoryParam = searchParams.get("category");
    const itemParam = searchParams.get("item");
    if (itemParam) setSearchQuery(itemParam);
    else if (categoryParam) setSearchQuery(categoryParam);
  }, [searchParams]);

  // Reset pagination when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeMainCategory, activeSubCategory, searchQuery]);

  const handleMainCategoryClick = (mainCat: string) => {
    setActiveMainCategory(mainCat);
    setActiveSubCategory("All");
    setSearchQuery("");
  };

  const filteredProducts = useMemo(() => {
    let filtered = initialProducts;
    if (activeMainCategory !== "All Products") {
      const allowedSubCats = CATEGORY_MAP[activeMainCategory];
      filtered = filtered.filter((p) => allowedSubCats.includes(p.category));
    }
    if (activeSubCategory !== "All") {
      filtered = filtered.filter((p) => p.category === activeSubCategory);
    }
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase().trim();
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
  }, [activeMainCategory, activeSubCategory, searchQuery, initialProducts]);

  // Pagination Logic
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);

  const currentSubCategories =
    activeMainCategory === "All Products"
      ? []
      : CATEGORY_MAP[activeMainCategory];

  return (
    <div className="w-full">
      {/* --- FIXED SEARCH & HEADER SECTION --- */}
      <div className="sticky top-[80px] z-30 bg-white border-b border-gray-100 mb-8 pb-6 pt-2">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold text-brand-dark">
              Products Catalog
            </h1>
            <p className="text-brand-slate text-sm mt-1">
              {filteredProducts.length} items found
            </p>
          </div>

          <div className="relative w-full md:w-80 lg:w-96">
            <input
              type="text"
              placeholder="Search by name, category, or code..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-3.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-brand-navy outline-none shadow-sm transition-all text-brand-dark placeholder-gray-400 bg-gray-50/50"
            />
            <svg
              className="absolute left-4 top-4 w-5 h-5 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3.5 w-7 h-7 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-brand-navy hover:text-white transition-colors"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* --- SIDEBAR --- */}
        <div className="w-full lg:w-64 flex-shrink-0">
          <div className="sticky top-48 bg-gray-50 p-5 rounded-2xl border border-gray-200 shadow-sm">
            <h2 className="text-sm font-bold tracking-widest text-brand-dark uppercase mb-4 border-b border-gray-200 pb-2">
              Categories
            </h2>
            <ul className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
              {Object.keys(CATEGORY_MAP).map((mainCat) => (
                <li key={mainCat}>
                  <button
                    onClick={() => handleMainCategoryClick(mainCat)}
                    className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeMainCategory === mainCat ? "bg-brand-navy text-white shadow-md scale-[1.02]" : "text-brand-slate hover:bg-gray-200"}`}
                  >
                    {mainCat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* --- PRODUCT GRID --- */}
        <div className="flex-1">
          {activeMainCategory !== "All Products" &&
            currentSubCategories.length > 0 && (
              <div className="hidden sm:block mb-8 bg-white p-2 rounded-xl">
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setActiveSubCategory("All")}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${activeSubCategory === "All" ? "bg-brand-dark text-white" : "bg-gray-100 text-brand-slate hover:bg-gray-200"}`}
                  >
                    All {activeMainCategory}
                  </button>
                  {currentSubCategories.map((subCat) => (
                    <button
                      key={subCat}
                      onClick={() => setActiveSubCategory(subCat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${activeSubCategory === subCat ? "bg-brand-dark text-white" : "bg-gray-100 text-brand-slate hover:bg-gray-200"}`}
                    >
                      {subCat}
                    </button>
                  ))}
                </div>
              </div>
            )}

          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {currentItems.map((product, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  key={product.id}
                  className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col group border-b-4 border-b-transparent hover:border-b-brand-navy"
                >
                  <div className="relative aspect-[4/5] w-full bg-[#f8fafc] overflow-hidden flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 300px"
                      priority={index < 4}
                      className="object-contain p-6 group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-5 flex flex-col flex-grow">
                    <h3 className="text-lg font-bold text-brand-dark mb-1 group-hover:text-brand-navy transition-colors line-clamp-1">
                      {product.name}
                    </h3>
                    <p className="text-[10px] font-black tracking-[0.2em] text-brand-slate uppercase mb-3">
                      {product.category}
                    </p>
                    <div className="mt-auto">
                      <span className="text-[11px] font-mono text-brand-navy bg-blue-50 px-2.5 py-1 rounded-md border border-blue-100">
                        Code: {product["item-code"]}
                      </span>
                      <Link
                        href={`/contact?item=${product["item-code"]}`}
                        className="mt-5 block w-full"
                      >
                        <button className="w-full bg-white border-2 border-brand-navy text-brand-navy font-bold py-3 rounded-xl hover:bg-brand-navy hover:text-white transition-all duration-300 text-sm active:scale-95 shadow-sm">
                          Request Quote
                        </button>
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* --- RESPONSIVE PAGINATION CONTROLS --- */}
          {totalPages > 1 && (
            <div className="mt-16 flex justify-center items-center gap-1.5 sm:gap-2 px-2">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="p-2.5 sm:p-3 rounded-xl border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors flex-shrink-0"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <div className="flex gap-1 sm:gap-2 items-center max-w-[70vw] sm:max-w-none overflow-x-auto no-scrollbar py-1">
                {[...Array(totalPages)].map((_, i) => {
                  const pageNum = i + 1;

                  // Hide excessive buttons on tiny mobile layouts
                  const isMobileFiltered =
                    totalPages > 5 &&
                    Math.abs(currentPage - pageNum) > 1 &&
                    pageNum !== 1 &&
                    pageNum !== totalPages;

                  if (isMobileFiltered) {
                    if (pageNum === 2 && currentPage > 3) {
                      return (
                        <span
                          key="ellipsis-start"
                          className="text-gray-400 px-1 text-sm sm:text-base select-none"
                        >
                          ...
                        </span>
                      );
                    }
                    if (
                      pageNum === totalPages - 1 &&
                      currentPage < totalPages - 2
                    ) {
                      return (
                        <span
                          key="ellipsis-end"
                          className="text-gray-400 px-1 text-sm sm:text-base select-none"
                        >
                          ...
                        </span>
                      );
                    }
                    return null;
                  }

                  return (
                    <button
                      key={i}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-9 h-9 text-xs sm:w-12 sm:h-12 sm:text-base rounded-xl font-bold transition-all flex-shrink-0 flex items-center justify-center ${
                        currentPage === pageNum
                          ? "bg-brand-navy text-white shadow-lg"
                          : "bg-white border border-gray-200 text-brand-slate hover:border-brand-navy"
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="p-2.5 sm:p-3 rounded-xl border border-gray-200 disabled:opacity-30 hover:bg-gray-50 transition-colors flex-shrink-0"
              >
                <svg
                  className="w-4 h-4 sm:w-5 sm:h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          )}

          {filteredProducts.length === 0 && (
            <div className="text-center py-32 bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 mt-6">
              <div className="text-5xl mb-4">🔍</div>
              <p className="text-brand-slate text-lg font-medium mb-4">
                No products found matching your criteria.
              </p>
              <button
                onClick={() => setSearchQuery("")}
                className="text-brand-navy font-extrabold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
