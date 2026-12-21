"use client";
import Image from "next/image";
import { useState, useMemo, useRef, useEffect, startTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  CATEGORY_MAP,
  CATEGORY_DESCRIPTIONS,
  matchesSubCategory,
  matchesMainCategory,
  slugifyProduct,
  type Product,
} from "@/lib/product-catalog";

function resolveCategoryFromUrl(
  catParam?: string | null,
  subParam?: string | null,
): { mainCategory: string; subCategory: string; search: string } {
  if (!catParam) {
    return { mainCategory: "All Products", subCategory: subParam || "All", search: "" };
  }

  const clean = catParam.trim();
  const lower = clean.toLowerCase();

  // 1. Direct or case-insensitive match on CATEGORY_MAP main category
  const matchedMain = Object.keys(CATEGORY_MAP).find(
    (key) => key.toLowerCase() === lower,
  );
  if (matchedMain) {
    const subCats = CATEGORY_MAP[matchedMain] || [];
    const matchedSub = subCats.find(
      (s) => s.toLowerCase() === (subParam || "").toLowerCase().trim(),
    );
    return {
      mainCategory: matchedMain,
      subCategory: matchedSub || "All",
      search: "",
    };
  }

  // 2. Specific aliases
  if (lower === "tracksuits" || lower === "tracksuit") {
    return {
      mainCategory: "Training Sets",
      subCategory: "Tracksuit",
      search: "",
    };
  }

  if (lower === "shortsets" || lower === "shortset" || lower === "shorts") {
    return {
      mainCategory: "All Products",
      subCategory: "All",
      search: "short",
    };
  }

  if (lower === "fitness") {
    return {
      mainCategory: "Fitness Wear (Men)",
      subCategory: "All",
      search: "",
    };
  }

  if (
    lower === "women wear" ||
    lower === "women" ||
    lower === "womens" ||
    lower === "women's"
  ) {
    return {
      mainCategory: "Women Wear",
      subCategory: "All",
      search: "",
    };
  }

  // 3. Subcategory lookup (e.g. category=Baseball or category=Soccer)
  for (const [mainCat, subCats] of Object.entries(CATEGORY_MAP)) {
    const foundSub = subCats.find((s) => s.toLowerCase() === lower);
    if (foundSub) {
      return {
        mainCategory: mainCat,
        subCategory: foundSub,
        search: "",
      };
    }
  }

  // 4. Fallback: treat unknown category as free-text search
  return {
    mainCategory: "All Products",
    subCategory: "All",
    search: clean,
  };
}

export default function ProductsClientWrapper({
  initialProducts,
  lastUpdated,
}: {
  initialProducts: Product[];
  lastUpdated: string;
}) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialResolved = useMemo(() => {
    const catParam = searchParams.get("category");
    const subParam = searchParams.get("sub");
    const itemParam = searchParams.get("item");
    const searchParam = searchParams.get("search") || searchParams.get("q");
    const resolved = resolveCategoryFromUrl(catParam, subParam);
    return {
      mainCategory: resolved.mainCategory,
      subCategory: resolved.subCategory,
      search: itemParam || searchParam || resolved.search,
    };
  }, [searchParams]);

  const [activeMainCategory, setActiveMainCategory] = useState(initialResolved.mainCategory);
  const [activeSubCategory, setActiveSubCategory] = useState(initialResolved.subCategory);
  const [searchQuery, setSearchQuery] = useState(initialResolved.search);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const itemsPerPage = 12;

  // Sync state if URL searchParams change
  useEffect(() => {
    const catParam = searchParams.get("category");
    const subParam = searchParams.get("sub");
    const itemParam = searchParams.get("item");
    const searchParam = searchParams.get("search") || searchParams.get("q");

    if (catParam || subParam || itemParam || searchParam) {
      const resolved = resolveCategoryFromUrl(catParam, subParam);
      startTransition(() => {
        setActiveMainCategory(resolved.mainCategory);
        setActiveSubCategory(resolved.subCategory);
        setSearchQuery(itemParam || searchParam || resolved.search);
      });
    } else if (searchParams.toString() === "") {
      startTransition(() => {
        setActiveMainCategory("All Products");
        setActiveSubCategory("All");
        setSearchQuery("");
      });
    }
  }, [searchParams]);

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const params = new URLSearchParams();
    if (activeMainCategory !== "All Products") {
      params.set("category", activeMainCategory);
    }
    if (activeSubCategory !== "All") {
      params.set("sub", activeSubCategory);
    }
    if (searchQuery.trim()) {
      params.set("search", searchQuery.trim());
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }, [activeMainCategory, activeSubCategory, searchQuery, router]);

  const handleMainCategoryClick = (mainCat: string) => {
    setActiveMainCategory(mainCat);
    setActiveSubCategory("All");
  };

  const handleResetFilters = () => {
    setActiveMainCategory("All Products");
    setActiveSubCategory("All");
    setSearchQuery("");
  };

  const activeFiltersCount =
    (activeMainCategory !== "All Products" ? 1 : 0) +
    (activeSubCategory !== "All" ? 1 : 0) +
    (searchQuery.trim() !== "" ? 1 : 0);

  const filteredProducts = useMemo(() => {
    let filtered = initialProducts;
    if (activeMainCategory !== "All Products") {
      filtered = filtered.filter((p) =>
        matchesMainCategory(p.category, activeMainCategory, p["item-code"])
      );
    }
    if (activeSubCategory !== "All") {
      filtered = filtered.filter((p) =>
        matchesSubCategory(p.category, activeSubCategory, activeMainCategory, p["item-code"])
      );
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

  // Pagination Logic — current page is derived from the URL and clamped to
  // the current filtered result set.
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / itemsPerPage),
  );
  const rawPage = parseInt(searchParams.get("page") || "1", 10);
  const currentPage = Math.min(
    Math.max(Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1, 1),
    totalPages,
  );
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredProducts.slice(
    indexOfFirstItem,
    indexOfLastItem,
  );

  const currentSubCategories =
    activeMainCategory === "All Products"
      ? []
      : CATEGORY_MAP[activeMainCategory];

  const [isHeaderVisible, setIsHeaderVisible] = useState(true);
  const lastScrollY = useRef(0);

  useEffect(() => {
    let frameId = 0;

    const handleScroll = () => {
      window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        const distanceMoved = currentScrollY - lastScrollY.current;

        if (currentScrollY <= 80) {
          setIsHeaderVisible(true);
        } else if (distanceMoved > 8) {
          setIsHeaderVisible(false);
        } else if (distanceMoved < -8) {
          setIsHeaderVisible(true);
        }

        lastScrollY.current = currentScrollY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className="w-full bg-black text-white">
      {/* --- FIXED SEARCH & HEADER SECTION --- */}
      <div
        className={`sticky top-[72px] md:top-[80px] z-30 mb-6 rounded-b-[28px] border-b border-white/10 bg-[#111111]/95 px-0 pb-5 pt-4 backdrop-blur-xl w-full transition-all duration-300 ease-in-out ${
          isHeaderVisible
            ? "translate-y-0 opacity-100"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white">
              Products Catalog
            </h1>
            <p className="text-white text-xs sm:text-sm mt-1">
              {filteredProducts.length} items found
            </p>
            <p className="text-gray-300 text-xs mt-1">
              Last updated:{" "}
              {new Date(lastUpdated).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
                timeZone: "UTC",
              })}
            </p>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto">
            {/* Search Input */}
            <div className="relative flex-1 md:w-80 lg:w-96">
              <input
                type="text"
                placeholder="Search by name, category, or code..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-9 py-3 rounded-xl border border-white/10 focus:ring-2 focus:ring-brand-navy outline-none shadow-xs transition-all text-sm text-white placeholder-gray-400 bg-[#111111]"
              />
              <svg
                className="absolute left-3.5 top-3.5 w-4 h-4 text-gray-400"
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
                  className="absolute right-2.5 top-3 w-6 h-6 flex items-center justify-center rounded-full bg-gray-200 text-gray-600 hover:bg-brand-navy hover:text-white transition-colors text-xs"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Mobile Filters Dialog Trigger Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 bg-brand-navy hover:bg-brand-dark text-white px-4 py-3 rounded-xl font-bold text-sm shadow-sm transition-all active:scale-95 flex-shrink-0"
              aria-label="Open Category Filters"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                />
              </svg>
              {/* <span>Filters</span> */}
              {activeFiltersCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-white text-brand-navy text-xs font-black flex items-center justify-center">
                  {activeFiltersCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* --- ACTIVE FILTER CHIPS / BADGES --- */}
      {activeFiltersCount > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="flex flex-wrap items-center gap-2 bg-[#111111] p-3 rounded-xl border border-white/10">
            <span className="text-xs font-bold text-gray-300 uppercase tracking-wider">
              Active Filters:
            </span>

            {activeMainCategory !== "All Products" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-brand-navy text-white shadow-xs">
                Category: {activeMainCategory}
                <button
                  onClick={() => {
                    setActiveMainCategory("All Products");
                    setActiveSubCategory("All");
                  }}
                  className="hover:text-red-300 ml-1 font-bold"
                >
                  ✕
                </button>
              </span>
            )}

            {activeSubCategory !== "All" && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-red-600 text-white shadow-xs">
                Sub: {activeSubCategory}
                <button
                  onClick={() => setActiveSubCategory("All")}
                  className="hover:text-red-300 ml-1 font-bold"
                >
                  ✕
                </button>
              </span>
            )}

            {searchQuery && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-gray-800 text-white shadow-xs">
                Query: &quot;{searchQuery}&quot;
                <button
                  onClick={() => setSearchQuery("")}
                  className="hover:text-red-300 ml-1 font-bold"
                >
                  ✕
                </button>
              </span>
            )}

            <button
              onClick={handleResetFilters}
              className="text-xs font-bold text-brand-navy hover:underline ml-auto"
            >
              Clear All
            </button>
          </div>
        </div>
      )}

      {/* --- MOBILE FILTER DIALOG MODAL --- */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50"
            />

            {/* Modal Dialog Sheet */}
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 250 }}
              className="fixed inset-x-0 bottom-0 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 max-h-[85vh] sm:max-w-lg sm:mx-auto bg-black text-white rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col z-50 overflow-hidden"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#111111]">
                <div>
                  <h2 className="text-lg font-bold text-brand-navy">
                    Category &amp; Filters
                  </h2>
                  <p className="text-xs text-gray-300">
                    Select categories and sub-menu options
                  </p>
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-8 h-8 rounded-full bg-gray-200 hover:bg-brand-navy hover:text-white flex items-center justify-center text-gray-700 font-bold transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body: Categories & Sub-categories Menu */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                <div className="space-y-3">
                  {Object.keys(CATEGORY_MAP).map((mainCat) => {
                    const isSelected = activeMainCategory === mainCat;
                    const subCats = CATEGORY_MAP[mainCat];
                    const hasSubCats = subCats.length > 0;

                    return (
                      <div
                        key={mainCat}
                        className={`rounded-2xl border transition-all overflow-hidden ${isSelected
                          ? "border-brand-navy bg-red-50/20 shadow-xs"
                          : "border-white/10 bg-[#111111]"
                          }`}
                      >
                        {/* Main Category Header Button */}
                        <button
                          onClick={() => handleMainCategoryClick(mainCat)}
                          className={`w-full flex items-center justify-between px-4 py-3.5 text-left font-bold text-sm transition-colors ${isSelected
                            ? "bg-brand-navy text-white"
                            : "text-white hover:bg-white/10"
                            }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>{mainCat}</span>
                            {isSelected && (
                              <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-normal">
                                Active
                              </span>
                            )}
                          </span>
                          {hasSubCats && (
                            <svg
                              className={`w-4 h-4 transition-transform duration-200 ${isSelected ? "rotate-180 text-white" : "text-gray-400"
                                }`}
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M19 9l-7 7-7-7"
                              />
                            </svg>
                          )}
                        </button>

                        {/* Sub-category Sub-menu */}
                        {isSelected && hasSubCats && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="p-3 bg-red-50/40 border-t border-red-100"
                          >
                            <p className="text-[11px] font-bold tracking-wider uppercase text-brand-navy mb-2 px-1">
                              Sub-Categories Sub-Menu:
                            </p>
                            <div className="flex flex-wrap gap-2">
                              <button
                                onClick={() => setActiveSubCategory("All")}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSubCategory === "All"
                                  ? "bg-brand-dark text-white shadow-xs"
                                  : "bg-black text-white border border-white/10 hover:bg-white/10"
                                  }`}
                              >
                                All {mainCat}
                              </button>
                              {subCats.map((subCat) => (
                                <button
                                  key={subCat}
                                  onClick={() => setActiveSubCategory(subCat)}
                                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${activeSubCategory === subCat
                                    ? "bg-brand-dark text-white shadow-xs"
                                    : "bg-black text-white border border-white/10 hover:bg-white/10"
                                    }`}
                                >
                                  {subCat}
                                </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 bg-[#111111] border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-2.5 text-xs font-bold text-gray-300 hover:text-white transition-colors"
                >
                  Reset All
                </button>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="flex-1 bg-brand-navy hover:bg-brand-dark text-white font-bold py-3 px-4 rounded-xl text-sm transition-all shadow-md active:scale-95 text-center"
                >
                  Show {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* --- DESKTOP SIDEBAR --- */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div
              className={`sticky transition-all duration-300 ease-in-out bg-[#343C46] p-5 rounded-[24px] border border-white/10 max-h-[calc(100vh-110px)] overflow-y-auto ${
                isHeaderVisible ? "top-[190px]" : "top-[96px]"
              }`}
            >
              <h2 className="text-sm font-bold tracking-widest text-brand-navy uppercase mb-4 border-b border-white/10 pb-2">
                Categories
              </h2>
              <ul className="flex flex-col gap-1.5">
                {Object.keys(CATEGORY_MAP).map((mainCat) => (
                  <li key={mainCat}>
                    <button
                      onClick={() => handleMainCategoryClick(mainCat)}
                      className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeMainCategory === mainCat
                        ? "bg-brand-navy text-white shadow-md scale-[1.02]"
                        : "text-gray-300 hover:bg-white/10"
                        }`}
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
            {/* Category Description */}
            {CATEGORY_DESCRIPTIONS[activeMainCategory] && (
              <p className="text-white text-sm sm:text-base leading-relaxed mb-6 max-w-3xl">
                {CATEGORY_DESCRIPTIONS[activeMainCategory]}
              </p>
            )}

            {/* Desktop Sub-Category Filter Bar */}
            {activeMainCategory !== "All Products" &&
              currentSubCategories.length > 0 && (
                <div className="hidden lg:block mb-8 bg-[#111111] p-3 rounded-xl border border-white/10 shadow-xs">
                  <p className="text-xs font-bold uppercase tracking-wider text-gray-300 mb-2">
                    Sub-Categories:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => setActiveSubCategory("All")}
                      className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${activeSubCategory === "All"
                        ? "bg-brand-dark text-white"
                        : "bg-[#111111] text-gray-300 hover:bg-white/10"
                        }`}
                    >
                      All {activeMainCategory}
                    </button>
                    {currentSubCategories.map((subCat) => (
                      <button
                        key={subCat}
                        onClick={() => setActiveSubCategory(subCat)}
                        className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${activeSubCategory === subCat
                          ? "bg-brand-dark text-white"
                          : "bg-[#111111] text-gray-300 hover:bg-white/10"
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
                    className="bg-[#343C46] border border-white/10 rounded-[24px] overflow-hidden shadow-sm hover:-translate-y-1 hover:border-brand-navy transition-all duration-300 flex flex-col group"
                  >
                    <Link href={`/products/${slugifyProduct(product)}`}>
                      <div className="relative aspect-[4/5] w-full bg-[#343C46] overflow-hidden flex-shrink-0" data-protected-image="true">
                        <Image
                          src={product.image}
                          alt={`Custom ${product.name} - Style ${product["item-code"]}`}
                          fill
                          sizes="(max-width: 768px) 100vw, 300px"
                          priority={index < 6}
                          loading={index < 6 ? "eager" : "lazy"}
                          draggable={false}
                          className="object-contain p-6 group-hover:scale-110 transition-transform duration-700 select-none pointer-events-none"
                        />
                        <div className="absolute inset-0 z-10 bg-transparent select-none pointer-events-auto" />
                      </div>
                    </Link>
                    <div className="p-5 flex flex-col flex-grow">
                      <Link href={`/products/${slugifyProduct(product)}`}>
                        <h3 className="text-lg font-bold text-white mb-1 group-hover:text-brand-navy transition-colors line-clamp-1">
                          {product.name} — {product["item-code"]}
                        </h3>
                      </Link>
                      <p className="text-[10px] font-black tracking-[0.2em] text-white uppercase mb-3">
                        {product.category}
                      </p>
                      <div className="mt-auto">
                        <span className="text-[11px] font-mono text-brand-navy bg-red-50 px-2.5 py-1 rounded-md border border-red-100">
                          Code: {product["item-code"]}
                        </span>
                        <Link
                          href={`/products/${slugifyProduct(product)}`}
                          className="mt-5 block w-full"
                        >
                          <button className="w-full bg-white border-2 border-white text-black font-black py-3 rounded-full hover:bg-brand-navy hover:border-brand-navy hover:text-white transition-colors text-sm">
                            View Details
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
                {currentPage > 1 ? (
                  <Link
                    href={`/products?page=${currentPage - 1}`}
                    scroll={false}
                    className="p-2.5 sm:p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors flex-shrink-0 flex items-center justify-center"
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
                  </Link>
                ) : (
                  <span className="p-2.5 sm:p-3 rounded-xl border border-gray-200 opacity-30 flex-shrink-0 flex items-center justify-center">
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
                  </span>
                )}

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
                      <Link
                        key={i}
                        href={`/products?page=${pageNum}`}
                        scroll={false}
                        className={`w-9 h-9 text-xs sm:w-12 sm:h-12 sm:text-base rounded-xl font-bold transition-all flex-shrink-0 flex items-center justify-center ${currentPage === pageNum
                          ? "bg-brand-navy text-white shadow-lg"
                          : "bg-[#111111] border border-white/10 text-gray-300 hover:border-brand-navy"
                          }`}
                      >
                        {pageNum}
                      </Link>
                    );
                  })}
                </div>

                {currentPage < totalPages ? (
                  <Link
                    href={`/products?page=${currentPage + 1}`}
                    scroll={false}
                    className="p-2.5 sm:p-3 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors flex-shrink-0 flex items-center justify-center"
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
                  </Link>
                ) : (
                  <span className="p-2.5 sm:p-3 rounded-xl border border-gray-200 opacity-30 flex-shrink-0 flex items-center justify-center">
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
                  </span>
                )}
              </div>
            )}

            {filteredProducts.length === 0 && (
              <div className="text-center py-32 bg-[#111111] rounded-3xl border-2 border-dashed border-white/10 mt-6">
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-gray-300 text-lg font-medium mb-4">
                  No products found matching your criteria.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="text-brand-navy font-extrabold hover:underline"
                >
                  Clear all filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

