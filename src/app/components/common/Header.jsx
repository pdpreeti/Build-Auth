"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaBars,
  FaTimes,
  FaChevronDown,
  FaCarrot,
  FaEgg,
  FaBreadSlice,
  FaCoffee,
  FaHome,
  FaTags,
  FaHeadset,
  FaShoppingCart,
  FaUser,
  FaTruck,
  FaInfoCircle,
} from "react-icons/fa";
import { FaBoxes } from "react-icons/fa";

const categories = [
  {
    name: "Fresh Fruits & Vegetables",
    description: "Farm fresh fruits and vegetables delivered daily",
    href: "/fresh-fruits-vegetables",
    icon: FaCarrot,
    iconClass: "text-green-600",
  },
  {
    name: "Dairy & Eggs",
    description: "Milk, cheese, butter and farm fresh eggs",
    href: "/dairy&egg-products",
    icon: FaEgg,
    iconClass: "text-yellow-500",
  },
  {
    name: "Bakery & Snacks",
    description: "Fresh breads, cookies, chips and snacks",
    href: "#",
    icon: FaBreadSlice,
    iconClass: "text-orange-500",
  },
  {
    name: "Beverages",
    description: "Juices, soft drinks, tea and coffee",
    href: "#",
    icon: FaCoffee,
    iconClass: "text-amber-700",
  },
  {
    name: "Household Essentials",
    description: "Cleaning supplies and daily household products",
    href: "#",
    icon: FaHome,
    iconClass: "text-blue-500",
  },
];

const Header = () => {
  const [desktopCategoriesOpen, setDesktopCategoriesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileCategoriesOpen, setMobileCategoriesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileCategoriesOpen(false);
  };

  return (
    <header className="relative z-50 bg-white shadow-sm">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5">
            <span className="sr-only">QuickCart</span>
            <h1 className="text-2xl font-bold text-green-500">QuickCart</h1>
          </Link>
        </div>

        <div className="flex lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
          >
            <span className="sr-only">Open main menu</span>
            <FaBars className="text-xl" />
          </button>
        </div>

        <div className="hidden lg:flex lg:gap-x-12">
          <div className="relative">
            <button
              type="button"
              onClick={() => setDesktopCategoriesOpen((isOpen) => !isOpen)}
              className="flex items-center gap-2 text-sm font-semibold text-gray-900"
              aria-expanded={desktopCategoriesOpen}
            >
              Categories
              <FaChevronDown
                className={`text-gray-400 transition ${desktopCategoriesOpen ? "rotate-180" : ""
                  }`}
              />
            </button>

            {desktopCategoriesOpen && (
              <div className="absolute left-1/2 top-full mt-4 w-screen max-w-md -translate-x-1/2 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5">
                <div className="p-4">
                  {categories.map((category) => {
                    const Icon = category.icon;

                    return (
                      <Link
                        key={category.name}
                        href={category.href}
                        onClick={() => setDesktopCategoriesOpen(false)}
                        className="group relative flex items-center gap-x-6 rounded-lg p-4 text-sm/6 hover:bg-gray-50"
                      >
                        <span className="flex size-11 flex-none items-center justify-center rounded-lg bg-gray-50 group-hover:bg-white">
                          <Icon className={`size-6 ${category.iconClass}`} />
                        </span>
                        <span className="flex-auto">
                          <span className="block font-semibold text-gray-900">
                            {category.name}
                          </span>
                          <span className="mt-1 block text-gray-600">
                            {category.description}
                          </span>
                        </span>
                      </Link>
                    );
                  })}
                </div>
                <div className="grid grid-cols-2 divide-x divide-gray-900/5 bg-gray-50">
                  <a
                    href="#"
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100"
                  >
                    <FaTags className="size-5 text-red-500" />
                    Today&apos;s Deals
                  </a>
                  <a
                    href="#"
                    className="flex items-center justify-center gap-x-2.5 p-3 text-sm/6 font-semibold text-gray-900 hover:bg-gray-100"
                  >
                    <FaHeadset className="size-5 text-green-500" />
                    Customer Support
                  </a>
                </div>
              </div>
            )}
          </div>

          <Link href="/" className="text-sm/6 font-semibold text-gray-900">
            Home
          </Link>
          <a href="#" className="text-sm/6 font-semibold text-gray-900">
            Deals
          </a>
          <a href="#" className="text-sm/6 font-semibold text-gray-900">
            Track Order
          </a>
          <Link
            href="/about-us"
            className="text-sm/6 font-semibold text-gray-900"
          >
            About Us
          </Link>
          <Link href="/all-products" className="text-sm/6 font-semibold text-gray-900">
            All Products
          </Link>
        </div>

        <div className="hidden items-center gap-6 lg:flex lg:flex-1 lg:justify-end">
          <Link href="/sign in" className="text-sm/6 font-semibold text-gray-900">
            <span className="flex items-center gap-2">
              <FaUser />
              Sign In
            </span>
          </Link>

          <a
            href="#"
            className="flex items-center gap-2 text-sm font-semibold text-gray-900"
          >
            <FaShoppingCart className="text-green-600" />
            Cart (0)
          </a>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu backdrop"
            className="absolute inset-0 bg-black/20"
            onClick={closeMobileMenu}
          />
          <div className="absolute inset-y-0 right-0 w-full overflow-y-auto bg-white p-6 shadow-xl sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between">
              <Link href="/" onClick={closeMobileMenu} className="-m-1.5 p-1.5">
                <span className="sr-only">QuickCart</span>
                <h1 className="text-2xl font-bold text-green-500">QuickCart</h1>
              </Link>
              <button
                type="button"
                onClick={closeMobileMenu}
                className="-m-2.5 rounded-md p-2.5 text-gray-700"
              >
                <FaTimes className="text-xl" />
                <span className="sr-only">Close menu</span>
              </button>
            </div>

            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-gray-500/10">
                <div className="space-y-2 py-6">
                  <div className="-mx-3">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileCategoriesOpen((isOpen) => !isOpen)
                      }
                      className="flex w-full items-center justify-between rounded-lg py-2 pr-3.5 pl-3 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                      aria-expanded={mobileCategoriesOpen}
                    >
                      Categories
                      <FaChevronDown
                        className={`text-sm transition ${mobileCategoriesOpen ? "rotate-180" : ""
                          }`}
                      />
                    </button>

                    {mobileCategoriesOpen && (
                      <div className="mt-2 block space-y-2">
                        {categories.map((category) => (
                          <Link
                            key={category.name}
                            href={category.href}
                            onClick={closeMobileMenu}
                            className="block rounded-lg py-2 pr-3 pl-6 text-sm/7 font-semibold text-gray-900 hover:bg-gray-50"
                          >
                            {category.name}
                          </Link>
                        ))}
                        <a
                          href="#"
                          className="block rounded-lg py-2 pr-3 pl-6 text-sm/7 font-semibold text-gray-900 hover:bg-gray-50"
                        >
                          Today&apos;s Deals
                        </a>
                        <a
                          href="#"
                          className="block rounded-lg py-2 pr-3 pl-6 text-sm/7 font-semibold text-gray-900 hover:bg-gray-50"
                        >
                          Customer Support
                        </a>
                      </div>
                    )}
                  </div>

                  <Link
                    href="/"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-900"
                  >
                    <FaHome className="text-emerald-700" />
                    Home
                  </Link>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm font-semibold text-gray-900"
                  >
                    <FaTags className="text-red-500" />
                    Deals
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm font-semibold text-gray-900"
                  >
                    <FaTruck className="text-blue-500" />
                    Track Order
                  </a>
                  <Link
                    href="/about-us"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-900"
                  >
                    <FaInfoCircle className="text-green-500" />
                    About Us
                  </Link>
                  <Link
                    href="/all-products"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-900"
                  >
                    <FaBoxes className="text-xl text-purple-500" />
                    All Products
                  </Link>
              
                </div>

                <div className="space-y-4 py-6">
                  <Link
                    href="/sign in"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-2 text-sm font-semibold text-gray-900"
                  >
                    <FaUser className="text-green-500" />
                    Sign In
                  </Link>
                  <a
                    href="#"
                    className="flex items-center gap-2 text-sm font-semibold text-gray-900"
                  >
                    <FaShoppingCart className="text-green-500" />
                    Cart (0)
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
