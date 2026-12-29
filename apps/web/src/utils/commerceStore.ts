import { useEffect, useState } from "react";

export interface ShopProduct {
  id: string;
  stripeProductId: string;
  badge: string;
  title: string;
  priceCents: number;
  priceLabel: string;
  description: string;
  art: string;
  checkoutUrl: string;
}

export const SHOP_DIGITAL_PRODUCTS: ShopProduct[] = [
  {
    id: "printable-bundle",
    stripeProductId: "prod_VtaLNPJ2QkJXmo",
    badge: "1 · DIGITAL PRINTABLES · 8-PAGE PDF",
    title: "Bennie Digital Printable Activity Bundle",
    priceCents: 999,
    priceLabel: "$9.99",
    description:
      "Instant-download 52-landmark Whiskerly Woods map, sight-word flashcards, This Book Belongs To bookplate, bookmarks, and reading passport.",
    art: "/art/bennie-rainbow-mural.jpg",
    checkoutUrl:
      (import.meta.env.VITE_STRIPE_PRINTABLES_URL as string | undefined) ||
      "https://buy.stripe.com/3cI14o95i8Ez1Qscv3dIA00",
  },
  {
    id: "digital-book",
    stripeProductId: "prod_VtaL9ejSFT2Qic",
    badge: "2 · DIGITAL BOOK · 24-PAGE STORY & COLORING",
    title: "Bennie Digital Coloring & Story Book",
    priceCents: 999,
    priceLabel: "$9.99",
    description:
      "Downloadable Bennie and the Lost Toy illustrated digital storybook with Route Atlas trail maps and family home-printing rights.",
    art: "/art/bennie-rainbow-crayons.jpg",
    checkoutUrl:
      (import.meta.env.VITE_STRIPE_DIGITAL_BOOK_URL as string | undefined) ||
      "https://buy.stripe.com/fZu9AU0M9ID8eQ7aJdIA01",
  },
  {
    id: "learning-pack",
    stripeProductId: "prod_VtaLB42jIuy3YF",
    badge: "3 · INTERACTIVE LEARNING · FAMILY PACK",
    title: "Bennie Interactive Learning Pack",
    priceCents: 999,
    priceLabel: "$9.99",
    description:
      "Downloadable phonics, Magical Blue Bow emotional learning, and Whiskerly Woods family activity pack for home or classroom.",
    art: "/art/bennie-big-feelings.jpg",
    checkoutUrl:
      (import.meta.env.VITE_STRIPE_LEARNING_PACK_URL as string | undefined) ||
      "https://buy.stripe.com/8x214ochu7AvgLm2UtdIA02",
  },
];

export interface CartItem {
  productId: string; // matches ShopProduct.stripeProductId
  quantity: number;
}

export interface SavedOrderRecord {
  sessionId: string;
  purchasedAt: string;
  customerEmail?: string | null;
  amountTotalCents: number;
  titles: string[];
}

export interface FamilyClubState {
  cart: CartItem[];
  wishlistBooks: number[];
  ownedBooks: number[];
  savedOrders: SavedOrderRecord[];
  parentName: string;
  parentEmail: string;
  membershipTier: "guest" | "free" | "premium_waitlist";
}

const STORAGE_KEY = "bennie_commerce_club_v1";
const CHANGE_EVENT = "bennie-commerce-change";

const DEFAULT_STATE: FamilyClubState = {
  cart: [],
  wishlistBooks: [],
  ownedBooks: [],
  savedOrders: [],
  parentName: "",
  parentEmail: "",
  membershipTier: "guest",
};

function readState(): FamilyClubState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<FamilyClubState>;
    return {
      cart: Array.isArray(parsed.cart) ? parsed.cart : [],
      wishlistBooks: Array.isArray(parsed.wishlistBooks) ? parsed.wishlistBooks : [],
      ownedBooks: Array.isArray(parsed.ownedBooks) ? parsed.ownedBooks : [],
      savedOrders: Array.isArray(parsed.savedOrders) ? parsed.savedOrders : [],
      parentName: typeof parsed.parentName === "string" ? parsed.parentName : "",
      parentEmail: typeof parsed.parentEmail === "string" ? parsed.parentEmail : "",
      membershipTier:
        parsed.membershipTier === "free" || parsed.membershipTier === "premium_waitlist"
          ? parsed.membershipTier
          : "guest",
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function writeState(next: FamilyClubState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(CHANGE_EVENT));
  } catch {
    // ignore storage quota errors
  }
}

export function addToCart(stripeProductId: string, qty = 1) {
  const cur = readState();
  const existing = cur.cart.find((item) => item.productId === stripeProductId);
  const nextCart = existing
    ? cur.cart.map((item) =>
        item.productId === stripeProductId
          ? { ...item, quantity: Math.min(10, item.quantity + qty) }
          : item
      )
    : [...cur.cart, { productId: stripeProductId, quantity: Math.min(10, Math.max(1, qty)) }];
  writeState({ ...cur, cart: nextCart });
}

export function updateCartQuantity(stripeProductId: string, quantity: number) {
  const cur = readState();
  const nextCart =
    quantity <= 0
      ? cur.cart.filter((item) => item.productId !== stripeProductId)
      : cur.cart.map((item) =>
          item.productId === stripeProductId
            ? { ...item, quantity: Math.min(10, Math.max(1, quantity)) }
            : item
        );
  writeState({ ...cur, cart: nextCart });
}

export function removeFromCart(stripeProductId: string) {
  const cur = readState();
  writeState({
    ...cur,
    cart: cur.cart.filter((item) => item.productId !== stripeProductId),
  });
}

export function clearCart() {
  const cur = readState();
  writeState({ ...cur, cart: [] });
}

export function toggleWishlistBook(bookNumber: number) {
  const cur = readState();
  const exists = cur.wishlistBooks.includes(bookNumber);
  writeState({
    ...cur,
    wishlistBooks: exists
      ? cur.wishlistBooks.filter((n) => n !== bookNumber)
      : [...cur.wishlistBooks, bookNumber].sort((a, b) => a - b),
  });
}

export function toggleOwnedBook(bookNumber: number) {
  const cur = readState();
  const exists = cur.ownedBooks.includes(bookNumber);
  writeState({
    ...cur,
    ownedBooks: exists
      ? cur.ownedBooks.filter((n) => n !== bookNumber)
      : [...cur.ownedBooks, bookNumber].sort((a, b) => a - b),
  });
}

export function recordVerifiedOrder(order: SavedOrderRecord, purchasedProductIds?: string[]) {
  const cur = readState();
  if (cur.savedOrders.some((o) => o.sessionId === order.sessionId)) return;
  const purchasedSet =
    purchasedProductIds && purchasedProductIds.length > 0 ? new Set(purchasedProductIds) : null;
  writeState({
    ...cur,
    cart: purchasedSet ? cur.cart.filter((item) => !purchasedSet.has(item.productId)) : cur.cart,
    savedOrders: [order, ...cur.savedOrders].slice(0, 25),
    parentEmail: cur.parentEmail || order.customerEmail || "",
  });
}

export function saveFamilyClubProfile(
  parentName: string,
  parentEmail: string,
  membershipTier: "free" | "premium_waitlist"
) {
  const cur = readState();
  writeState({
    ...cur,
    parentName: parentName.trim(),
    parentEmail: parentEmail.trim(),
    membershipTier,
  });
}

export function useCommerceStore() {
  const [state, setState] = useState<FamilyClubState>(() => readState());

  useEffect(() => {
    const sync = () => setState(readState());
    window.addEventListener(CHANGE_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CHANGE_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const enrichedCart = state.cart
    .map((item) => {
      const product = SHOP_DIGITAL_PRODUCTS.find((p) => p.stripeProductId === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is { productId: string; quantity: number; product: ShopProduct } =>
      Boolean(entry)
    );

  const cartCount = enrichedCart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotalCents = enrichedCart.reduce(
    (sum, item) => sum + item.product.priceCents * item.quantity,
    0
  );

  return {
    ...state,
    enrichedCart,
    cartCount,
    cartTotalCents,
  };
}
