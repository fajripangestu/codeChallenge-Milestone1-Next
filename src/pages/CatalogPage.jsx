import { useMemo } from "react";
import { Navigate, useLoaderData, useSearchParams } from "react-router-dom";
import catalog from "../data/catalog.json";

const currency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export async function catalogLoader() {
  await new Promise((resolve) => window.setTimeout(resolve, 120));
  return catalog;
}

function getSelection(searchParams, data) {
  const requestedCategory = searchParams.get("category") ?? "";
  const category = data.categories.some((item) => item.id === requestedCategory)
    ? requestedCategory
    : "";
  const subCategory = data.subCategories.some(
    (item) => item.id === searchParams.get("subCategory") && item.categoryId === category,
  )
    ? searchParams.get("subCategory")
    : "";
  const brand = data.brands.some(
    (item) => item.id === searchParams.get("brand") && item.subCategoryId === subCategory,
  )
    ? searchParams.get("brand")
    : "";

  return { category, subCategory, brand };
}

function CatalogPage() {
  const data = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();
  const selection = getSelection(searchParams, data);
  const normalizedSearchParams = new URLSearchParams();
  if (selection.category) normalizedSearchParams.set("category", selection.category);
  if (selection.subCategory) normalizedSearchParams.set("subCategory", selection.subCategory);
  if (selection.brand) normalizedSearchParams.set("brand", selection.brand);
  const normalizedSearch = normalizedSearchParams.toString();
  const hasInvalidFilter =
    (searchParams.get("category") ?? "") !== selection.category ||
    (searchParams.get("subCategory") ?? "") !== selection.subCategory ||
    (searchParams.get("brand") ?? "") !== selection.brand;

  const selectedCategory = data.categories.find((item) => item.id === selection.category);
  const selectedSubCategory = data.subCategories.find(
    (item) => item.id === selection.subCategory,
  );
  const selectedBrand = data.brands.find((item) => item.id === selection.brand);

  const availableSubCategories = data.subCategories.filter(
    (item) => item.categoryId === selection.category,
  );
  const availableBrands = data.brands.filter(
    (item) => item.subCategoryId === selection.subCategory,
  );

  const products = useMemo(() => {
    return data.products.filter((product) => {
      const brand = data.brands.find((item) => item.id === product.brandId);
      const subCategory = data.subCategories.find(
        (item) => item.id === brand?.subCategoryId,
      );

      if (selection.brand && product.brandId !== selection.brand) return false;
      if (selection.subCategory && brand?.subCategoryId !== selection.subCategory) return false;
      if (selection.category && subCategory?.categoryId !== selection.category) return false;
      return true;
    });
  }, [data, selection.brand, selection.category, selection.subCategory]);

  function updateFilter(name, value) {
    const next = new URLSearchParams(searchParams);
    if (value) next.set(name, value);
    else next.delete(name);

    if (name === "category") {
      next.delete("subCategory");
      next.delete("brand");
    } else if (name === "subCategory") {
      next.delete("brand");
    }

    setSearchParams(next);
  }

  function resetFilters() {
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  const breadcrumbs = [
    { label: "Beranda", onClick: resetFilters },
    { label: "Semua produk", onClick: resetFilters },
    ...(selectedCategory
      ? [
          {
            label: selectedCategory.name,
            onClick: () => {
              const next = new URLSearchParams();
              next.set("category", selectedCategory.id);
              setSearchParams(next);
            },
          },
        ]
      : []),
    ...(selectedSubCategory
      ? [
          {
            label: selectedSubCategory.name,
            onClick: () => {
              const next = new URLSearchParams();
              next.set("category", selectedCategory.id);
              next.set("subCategory", selectedSubCategory.id);
              setSearchParams(next);
            },
          },
        ]
      : []),
    ...(selectedBrand ? [{ label: selectedBrand.name }] : []),
  ];

  if (hasInvalidFilter) {
    return (
      <Navigate
        to={{ pathname: "/", search: normalizedSearch ? `?${normalizedSearch}` : "" }}
        replace
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f8f6] text-[#20211f]">
      <header className="sticky top-0 z-50 border-b border-black/[0.06] bg-[#f8f8f6]">
        <div className="mx-auto flex h-[76px] max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:max-w-none lg:px-12">
          <a className="brand-mark" href="/" aria-label="asliShop, beranda">
            asliShop
          </a>
          <nav aria-label="Navigasi utama" className="hidden items-center gap-9 text-[13px] text-[#666762] sm:flex">
            <a className="nav-link nav-link-active" href="#koleksi">Koleksi</a>
            <a className="nav-link" href="#produk">Produk</a>
            <a className="nav-link" href="#tentang">Tentang kami</a>
          </nav>
          <a
            href="#produk"
            className="rounded-full border border-[#d8d8d2] px-4 py-2 text-[12px] font-semibold tracking-wide transition hover:border-[#20211f] sm:px-5"
          >
            Jelajahi katalog
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1320px] px-5 pb-20 sm:px-8 lg:max-w-none lg:px-12">
        <section id="koleksi" className="relative overflow-hidden pt-11 sm:pt-16 lg:pt-[76px]">
          <div className="hero-orb hero-orb-one" aria-hidden="true" />
          <div className="hero-orb hero-orb-two" aria-hidden="true" />
          <div className="relative z-10 max-w-3xl">
            <p className="eyebrow mb-5">BELANJA AMAN, HATI TENANG</p>
            <h1 className="max-w-[780px] text-[42px] font-medium leading-[1.05] tracking-[-0.055em] sm:text-[62px] lg:text-[76px]">
              Belanja tanpa khawatir.
              <br />
              <span className="font-serif italic font-normal text-[#777a71]">Seller terverifikasi.</span>
            </h1>
            <p className="mt-6 max-w-[440px] text-[14px] leading-7 text-[#777872] sm:text-[15px]">
              Seller di asliShop telah terverifikasi dan terus kami pantau, agar kamu bisa berbelanja dengan lebih aman dan nyaman.
            </p>
          </div>
        </section>

        <div className="sticky top-[88px] z-40 mt-11 grid gap-3 rounded-[20px] border border-black/[0.06] bg-white/95 p-3 shadow-[0_8px_30px_rgba(27,30,22,0.035)] backdrop-blur sm:grid-cols-3 sm:gap-0 sm:p-2">
          <FilterSelect
            label="Kategori utama"
            name="category"
            value={selection.category}
            options={data.categories}
            placeholder="Pilih kategori"
            onChange={(value) => updateFilter("category", value)}
          />
          <FilterSelect
            label="Sub-kategori"
            name="subCategory"
            value={selection.subCategory}
            options={availableSubCategories}
            placeholder={selection.category ? "Pilih sub-kategori" : "Pilih kategori dulu"}
            disabled={!selection.category}
            onChange={(value) => updateFilter("subCategory", value)}
          />
          <FilterSelect
            label="Merek"
            name="brand"
            value={selection.brand}
            options={availableBrands}
            placeholder={selection.subCategory ? "Pilih merek" : "Pilih sub-kategori dulu"}
            disabled={!selection.subCategory}
            onChange={(value) => updateFilter("brand", value)}
          />
        </div>

        <div className="mt-5 mb-12 flex flex-wrap items-center justify-between gap-3 px-1 sm:mb-16">
          <p className="text-[12px] leading-5 text-[#85867f]">
            {selection.category
              ? "Persempit pilihanmu dengan filter di atas."
              : "Mulai dari kategori, lalu temukan pilihan yang paling sesuai."}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            disabled={!selection.category && !selection.subCategory && !selection.brand}
            className="text-[12px] font-semibold text-[#3d4039] underline decoration-[#b6b8af] underline-offset-4 transition hover:text-[#777a71] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Reset filter
          </button>
        </div>

        <section id="produk" className="scroll-mt-[332px] border-t border-black/[0.07] pt-8 sm:scroll-mt-[172px] sm:pt-10">
          <div className="mb-7 flex flex-col justify-between gap-5 sm:mb-9 sm:flex-row sm:items-end">
            <div>
              <nav aria-label="Breadcrumb">
                <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-[#92938c]">
                  {breadcrumbs.map((crumb, index) => (
                    <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
                      {index > 0 && <span aria-hidden="true" className="text-[#c4c5be]">/</span>}
                      {crumb.onClick ? (
                        <button
                          type="button"
                          className="transition hover:text-[#353731]"
                          onClick={crumb.onClick}
                        >
                          {crumb.label}
                        </button>
                      ) : (
                        <span className="font-medium text-[#555750]">{crumb.label}</span>
                      )}
                    </li>
                  ))}
                </ol>
              </nav>
              <h2 className="mt-4 text-[27px] font-medium tracking-[-0.04em] sm:text-[34px]">
                {selectedBrand?.name ??
                  selectedSubCategory?.name ??
                  selectedCategory?.name ??
                  "Pilihan untukmu"}
              </h2>
            </div>
            <p className="text-[12px] text-[#85867f]">
              Menampilkan <span className="font-semibold text-[#454740]">{products.length}</span>{" "}
              {products.length === 1 ? "produk" : "produk pilihan"}
            </p>
          </div>

          {products.length > 0 ? (
            <div className="grid grid-cols-1 gap-x-5 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
              {products.map((product) => {
                const brand = data.brands.find((item) => item.id === product.brandId);
                const subCategory = data.subCategories.find(
                  (item) => item.id === brand?.subCategoryId,
                );

                return (
                  <article key={product.id} className="product-card group">
                    <div className="product-visual">
                      <img className="product-photo" src={product.image} alt={product.name} />
                    </div>
                    <div className="flex items-start justify-between gap-3 pt-4">
                      <div>
                        <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.13em] text-[#85867f]">
                          {brand?.name} <span className="px-1 text-[#c2c3bd]">/</span> {subCategory?.name}
                        </p>
                        <h3 className="text-[14px] font-medium tracking-[-0.02em]">{product.name}</h3>
                      </div>
                      <span className="mt-0.5 whitespace-nowrap text-[12px] font-semibold">
                        {currency.format(product.price)}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#d6d7d0] px-6 py-16 text-center">
              <p className="text-lg font-medium">Belum ada produk untuk filter ini.</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-3 text-sm text-[#74766e] underline underline-offset-4"
              >
                Tampilkan semua produk
              </button>
            </div>
          )}
        </section>
      </main>

      <footer id="tentang" className="border-t border-black/[0.07]">
        <div className="mx-auto flex max-w-[1320px] flex-col gap-3 px-5 py-7 text-[11px] text-[#8b8c85] sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:max-w-none lg:px-12">
          <a className="brand-mark text-xl" href="/" aria-label="asliShop, kembali ke atas">asliShop</a>
          <p>Kami terus memantau seller agar belanjamu lebih nyaman.</p>
          <p>© 2026 asliShop</p>
        </div>
      </footer>
    </div>
  );
}

function FilterSelect({
  label,
  name,
  value,
  options,
  placeholder,
  disabled = false,
  onChange,
}) {
  return (
    <label className="filter-field">
      <span className="filter-label">{label}</span>
      <span className="relative block">
        <select
          name={name}
          value={value}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
          className="filter-select"
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.id} value={option.id}>
              {option.name}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute right-4 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#777872]"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </label>
  );
}

export default CatalogPage;
