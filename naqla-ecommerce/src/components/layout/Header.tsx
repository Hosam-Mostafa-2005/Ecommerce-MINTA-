import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  CaretDownIcon,
  HeartIcon,
  LeafIcon,
  ListIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  SignOutIcon,
  UserCircleIcon,
  XIcon,
} from "@phosphor-icons/react";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import { useCartStore } from "../../features/cart/store/useCartStore";
import { useWishlistStore } from "../../features/wishlist/store/useWishlistStore";

const NAV_LINKS = [
  { label: "Home", to: "/", matchPath: "/" },
  { label: "Shop", to: "/products", matchPath: "/products" },
  { label: "Categories", to: "/categories", matchPath: "/categories" },
];

export const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const itemCount = useCartStore((state) => state.itemCount);
  const wishlistCount = useWishlistStore((state) => state.items.length);
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const isInitialized = useAuthStore((state) => state.isInitialized);
  const logout = useAuthStore((state) => state.logout);

  useEffect(() => {
    if (!accountMenuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        accountMenuRef.current &&
        !accountMenuRef.current.contains(event.target as Node)
      ) {
        setAccountMenuOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setAccountMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [accountMenuOpen]);

  const handleLogout = async () => {
    setMobileMenuOpen(false);
    setAccountMenuOpen(false);
    await logout();
    navigate("/");
  };

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = searchQuery.trim();
    setMobileMenuOpen(false);
    if (trimmed) {
      navigate(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      navigate("/products");
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="w-full px-lg lg:px-2xl h-20 flex items-center justify-between gap-lg">
        {/* Left: Logo + Nav Links */}
        <div className="flex items-center gap-2xl">
          <Link to="/" className="flex items-center gap-sm shrink-0">
            <div className="w-9 h-9 rounded-md bg-primary text-on-primary flex items-center justify-center">
              <LeafIcon size={20} weight="fill" aria-hidden="true" />
            </div>
            <span className="font-headline text-headline-sm text-on-surface tracking-tight">
              MINTA
            </span>
          </Link>

          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-xs"
          >
            {NAV_LINKS.map((link) => {
              const isActive =
                link.matchPath !== "" && pathname === link.matchPath;
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  aria-current={isActive ? "page" : undefined}
                  className={
                    isActive
                      ? "px-md py-sm rounded-sm bg-primary-container text-on-primary-container text-label-md font-label"
                      : "px-md py-sm rounded-sm text-on-surface-variant hover:bg-surface-muted hover:text-on-surface text-label-md font-label transition-colors duration-150"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
            {isInitialized && isAuthenticated && (
              <Link
                to="/orders"
                aria-current={
                  pathname.startsWith("/orders") ? "page" : undefined
                }
                className={
                  pathname.startsWith("/orders")
                    ? "px-md py-sm rounded-sm bg-primary-container text-on-primary-container text-label-md font-label whitespace-nowrap"
                    : "px-md py-sm rounded-sm text-on-surface-variant hover:bg-surface-muted hover:text-on-surface text-label-md font-label whitespace-nowrap transition-colors duration-150"
                }
              >
                My Orders
              </Link>
            )}
          </nav>
        </div>

        {/* Center/Right: Search + Utility Icons */}
        <div className="flex items-center gap-md flex-1 justify-end min-w-0">
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex relative items-center flex-1 max-w-[22rem] min-w-[12rem]"
          >
            <label className="w-full relative flex items-center">
              <span className="sr-only">Search marketplace</span>
              <MagnifyingGlassIcon
                size={18}
                weight="regular"
                className="absolute left-md text-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fashion, tech, home..."
                className="w-full h-11 pl-3xl pr-md rounded-full border border-outline-variant bg-surface-muted text-body-sm text-on-surface placeholder:text-on-surface-variant/80 focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none transition-colors duration-150"
              />
            </label>
          </form>

          <div className="flex items-center gap-xs shrink-0">
            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved)`}
              className="relative w-10 h-10 rounded-full hover:bg-surface-muted flex items-center justify-center text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
            >
              <HeartIcon
                size={20}
                weight={wishlistCount > 0 ? "fill" : "regular"}
                className={wishlistCount > 0 ? "text-primary" : undefined}
                aria-hidden="true"
              />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-primary text-on-primary text-[11px] font-semibold inline-flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <Link
              to="/cart"
              aria-label={`Shopping cart with ${itemCount} items`}
              className="relative h-10 px-md rounded-full bg-surface-muted border border-outline-variant hover:border-primary flex items-center gap-xs text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
            >
              <ShoppingBagIcon
                size={20}
                weight="regular"
                className="text-primary"
                aria-hidden="true"
              />
              <span className="px-xs min-w-[20px] h-5 rounded-full bg-primary text-on-primary text-label-sm inline-flex items-center justify-center tabular-nums">
                {itemCount}
              </span>
            </Link>

            {isInitialized &&
              (isAuthenticated && user ? (
                <div
                  ref={accountMenuRef}
                  className="hidden lg:flex items-center pl-xs relative"
                >
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={accountMenuOpen}
                    onClick={() => setAccountMenuOpen((prev) => !prev)}
                    className="inline-flex items-center gap-xs h-9 px-md rounded-full bg-primary-container/60 hover:bg-primary-container text-on-primary-container text-label-md transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                  >
                    <UserCircleIcon
                      size={18}
                      weight="fill"
                      className="text-primary"
                      aria-hidden="true"
                    />
                    <span className="max-w-[8rem] truncate">
                      {user.firstName}
                    </span>
                    <CaretDownIcon
                      size={14}
                      weight="bold"
                      aria-hidden="true"
                      className={
                        accountMenuOpen
                          ? "rotate-180 transition-transform duration-150"
                          : "transition-transform duration-150"
                      }
                    />
                  </button>

                  {accountMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Account menu"
                      className="absolute right-0 top-full mt-xs w-56 rounded-lg bg-[#FFFBF6] border border-[#D7CFC9] shadow-[0_8px_24px_rgba(37,44,43,0.12)] p-xs z-40 flex flex-col gap-xs"
                    >
                      <div className="px-md py-sm border-b border-[#D7CFC9] flex flex-col gap-0.5">
                        <span className="text-label-md text-[#252C2B] truncate">
                          {user.firstName} {user.lastName}
                        </span>
                        <span className="text-caption text-[#5F6B6A] truncate">
                          {user.email}
                        </span>
                      </div>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={handleLogout}
                        className="w-full px-md py-sm rounded-sm text-left text-label-md text-[#252C2B] hover:bg-[#FDEAEA] hover:text-[#D32F2F] inline-flex items-center gap-sm transition-colors duration-150 cursor-pointer"
                      >
                        <SignOutIcon
                          size={16}
                          weight="regular"
                          aria-hidden="true"
                        />
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
                </div>
              ) : (
                <div className="hidden lg:flex items-center gap-xs pl-xs">
                  <Link
                    to="/login"
                    className="h-9 px-md rounded-full text-label-md text-on-surface-variant hover:bg-surface-muted hover:text-on-surface inline-flex items-center whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    className="h-9 px-md rounded-full bg-primary text-on-primary hover:bg-primary-hover text-label-md inline-flex items-center whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                  >
                    Register
                  </Link>
                </div>
              ))}

            <button
              type="button"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden w-10 h-10 rounded-full hover:bg-surface-muted flex items-center justify-center text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-150"
            >
              {mobileMenuOpen ? (
                <XIcon size={20} weight="regular" aria-hidden="true" />
              ) : (
                <ListIcon size={20} weight="regular" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-outline-variant bg-surface px-lg py-lg flex flex-col gap-md"
        >
          <form onSubmit={handleSearchSubmit} className="md:hidden">
            <label className="relative flex items-center">
              <span className="sr-only">Search marketplace</span>
              <MagnifyingGlassIcon
                size={18}
                weight="regular"
                className="absolute left-md text-on-surface-variant pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search fashion, tech, home..."
                className="w-full h-11 pl-3xl pr-md rounded-full border border-outline-variant bg-surface-muted text-body-sm text-on-surface placeholder:text-on-surface-variant/80 focus:bg-surface focus:border-primary focus:ring-2 focus:ring-primary/20 focus:outline-none"
              />
            </label>
          </form>
          <nav aria-label="Mobile navigation" className="flex flex-col gap-xs">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.matchPath !== "" && pathname === link.matchPath;
              return (
                <Link
                  key={link.label}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={
                    isActive
                      ? "px-md py-sm rounded-sm bg-primary-container text-on-primary-container text-label-md font-label"
                      : "px-md py-sm rounded-sm text-on-surface-variant hover:bg-surface-muted hover:text-on-surface text-label-md font-label transition-colors duration-150"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {isInitialized && (
            <div className="pt-sm border-t border-outline-variant flex flex-col gap-sm">
              {isAuthenticated && user ? (
                <>
                  <Link
                    to="/orders"
                    onClick={() => setMobileMenuOpen(false)}
                    className={
                      pathname.startsWith("/orders")
                        ? "px-md py-sm rounded-sm bg-[#D6EFE8] text-[#155E63] text-label-md font-medium"
                        : "px-md py-sm rounded-sm text-on-surface-variant hover:bg-surface-muted hover:text-[#155E63] text-label-md font-label transition-colors duration-150"
                    }
                  >
                    My Orders
                  </Link>
                  <div className="flex items-center justify-between gap-sm">
                    <span className="inline-flex items-center gap-xs text-label-md text-on-surface">
                      <UserCircleIcon
                        size={20}
                        weight="fill"
                        className="text-primary"
                        aria-hidden="true"
                      />
                      <span>
                        {user.firstName} {user.lastName}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="h-9 px-md rounded-sm border border-outline-variant text-label-md text-on-surface hover:border-primary hover:text-primary inline-flex items-center gap-xs transition-colors"
                    >
                      <SignOutIcon size={16} weight="regular" aria-hidden="true" />
                      <span>Logout</span>
                    </button>
                  </div>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-sm w-full">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="h-10 rounded-sm border border-outline-variant bg-surface text-on-surface text-label-md inline-flex items-center justify-center hover:border-primary transition-colors"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="h-10 rounded-sm bg-primary text-on-primary text-label-md inline-flex items-center justify-center hover:bg-primary-hover transition-colors"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </header>
  );
};
