"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

import { initialMockCartItems, validCoupons } from "../mocks/cartData";
import { CartService } from "../services/CartService";
import type { CartItemDto, CartSummaryDto, CouponDto } from "../types";

const CART_STORAGE_KEY = "maktech_cart_v1";
const COUPON_STORAGE_KEY = "maktech_cart_coupon_v1";
const CART_EVENT = "maktech_cart_updated";

function emitCartChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(CART_EVENT));
  }
}

function subscribe(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  window.addEventListener(CART_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(CART_EVENT, callback);
  };
}

const defaultCartJson = JSON.stringify(initialMockCartItems);

function getCartSnapshot(): string {
  if (typeof window === "undefined") return defaultCartJson;
  try {
    const item = window.localStorage.getItem(CART_STORAGE_KEY);
    if (item === null) {
      window.localStorage.setItem(CART_STORAGE_KEY, defaultCartJson);
      return defaultCartJson;
    }
    return item;
  } catch {
    return defaultCartJson;
  }
}

function getCouponSnapshot(): string {
  if (typeof window === "undefined") return "";
  try {
    return window.localStorage.getItem(COUPON_STORAGE_KEY) ?? "";
  } catch {
    return "";
  }
}

function getServerSnapshot(): string {
  return defaultCartJson;
}

function getCouponServerSnapshot(): string {
  return "";
}

interface CartContextValue {
  items: CartItemDto[];
  itemCount: number;
  isMounted: boolean;
  addItem: (item: CartItemDto) => boolean;
  removeItem: (id: string) => void;
  setItemSelected: (id: string, isSelected: boolean) => void;
  setAllSelected: (isSelected: boolean) => void;
  clearCart: () => void;
  isInCart: (idOrSlug: string) => boolean;
  appliedCoupon: CouponDto | null;
  applyCoupon: (code: string) => Promise<boolean>;
  removeCoupon: () => void;
  summary: CartSummaryDto;
}

const CartContext = createContext<CartContextValue | null>(null);

const cartServiceInstance = new CartService({
  getCartItems: async () => initialMockCartItems,
  validateCoupon: async (code: string) => {
    const normalized = code.trim().toUpperCase();
    const found = validCoupons.find((c) => c.code === normalized);
    return found ? { ...found } : null;
  },
});

export function CartProvider({ children }: { children: React.ReactNode }) {
  const cartJson = useSyncExternalStore(subscribe, getCartSnapshot, getServerSnapshot);
  const couponJson = useSyncExternalStore(subscribe, getCouponSnapshot, getCouponServerSnapshot);
  const isMounted = useSyncExternalStore(subscribe, () => true, () => false);

  const items: CartItemDto[] = useMemo(() => {
    try {
      return JSON.parse(cartJson);
    } catch {
      return initialMockCartItems;
    }
  }, [cartJson]);

  const appliedCoupon: CouponDto | null = useMemo(() => {
    if (!couponJson) return null;
    try {
      return JSON.parse(couponJson);
    } catch {
      return null;
    }
  }, [couponJson]);

  // Add Item (returns true if newly added, false if already in cart)
  const addItem = useCallback((newItem: CartItemDto): boolean => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      const current: CartItemDto[] = raw ? JSON.parse(raw) : initialMockCartItems;
      const exists = current.some(
        (it) => it.id === newItem.id || it.slug === newItem.slug,
      );
      if (exists) return false;

      const updated = [{ ...newItem, isSelected: true }, ...current];
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
      emitCartChange();
      return true;
    } catch {
      return false;
    }
  }, []);

  // Remove Item and persist to localStorage
  const removeItem = useCallback((id: string) => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      const current: CartItemDto[] = raw ? JSON.parse(raw) : initialMockCartItems;
      const updated = current.filter((it) => it.id !== id);
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
      emitCartChange();
    } catch {}
  }, []);

  const writeCart = (updated: CartItemDto[]) => {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
    emitCartChange();
  };

  const setItemSelected = useCallback((id: string, isSelected: boolean) => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      const current: CartItemDto[] = raw ? JSON.parse(raw) : initialMockCartItems;
      writeCart(
        current.map((item) =>
          item.id === id ? { ...item, isSelected } : item,
        ),
      );
    } catch {}
  }, []);

  const setAllSelected = useCallback((isSelected: boolean) => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      const current: CartItemDto[] = raw ? JSON.parse(raw) : initialMockCartItems;
      writeCart(current.map((item) => ({ ...item, isSelected })));
    } catch {}
  }, []);

  // Clear Entire Cart and persist to localStorage
  const clearCart = useCallback(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify([]));
      window.localStorage.removeItem(COUPON_STORAGE_KEY);
      emitCartChange();
    } catch {}
  }, []);

  // Check if item is already in cart
  const isInCart = useCallback(
    (idOrSlug: string): boolean => {
      return items.some(
        (item) => item.id === idOrSlug || item.slug === idOrSlug,
      );
    },
    [items],
  );

  // Apply Coupon
  const applyCoupon = useCallback(async (code: string): Promise<boolean> => {
    const coupon = await cartServiceInstance.validateCoupon(code);
    if (coupon) {
      try {
        window.localStorage.setItem(COUPON_STORAGE_KEY, JSON.stringify(coupon));
        emitCartChange();
      } catch {}
      return true;
    }
    return false;
  }, []);

  // Remove Coupon
  const removeCoupon = useCallback(() => {
    try {
      window.localStorage.removeItem(COUPON_STORAGE_KEY);
      emitCartChange();
    } catch {}
  }, []);

  // Dynamic calculated summary
  const summary = useMemo(() => {
    return cartServiceInstance.calculateSummary(items, appliedCoupon);
  }, [items, appliedCoupon]);

  const value: CartContextValue = useMemo(
    () => ({
      items,
      itemCount: isMounted ? items.length : 0,
      isMounted,
      addItem,
      removeItem,
      setItemSelected,
      setAllSelected,
      clearCart,
      isInCart,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      summary,
    }),
    [
      items,
      isMounted,
      addItem,
      removeItem,
      setItemSelected,
      setAllSelected,
      clearCart,
      isInCart,
      appliedCoupon,
      applyCoupon,
      removeCoupon,
      summary,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
