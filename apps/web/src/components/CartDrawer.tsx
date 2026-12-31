import { useState } from "react";
import {
  CreditCard,
  ExternalLink,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import {
  clearCart,
  removeFromCart,
  updateCartQuantity,
  useCommerceStore,
} from "../utils/commerceStore";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onBrowseBookshop: () => void;
}

export function CartDrawer({ open, onClose, onBrowseBookshop }: CartDrawerProps) {
  const { enrichedCart, cartCount, cartTotalCents, parentEmail } = useCommerceStore();
  const [checkingOut, setCheckingOut] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);

  if (!open) return null;

  const handleCheckout = async () => {
    if (enrichedCart.length === 0) return;
    setCheckingOut(true);
    setCheckoutError(null);
    try {
      const resp = await fetch("/.netlify/functions/create-cart-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: enrichedCart.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          customerEmail: parentEmail || undefined,
        }),
      });
      const data = (await resp.json().catch(() => null)) as {
        ok?: boolean;
        url?: string;
        message?: string;
      } | null;

      if (resp.ok && data?.ok && data.url) {
        window.location.href = data.url;
        return;
      }

      // Single-item graceful fallback to live Stripe Payment Link
      if (enrichedCart.length === 1 && enrichedCart[0].quantity === 1) {
        window.open(enrichedCart[0].product.checkoutUrl, "_blank", "noopener,noreferrer");
        return;
      }

      setCheckoutError(
        data?.message ||
          "Could not start multi-item Stripe Checkout right now. You can also check out any single item directly below."
      );
    } catch {
      if (enrichedCart.length === 1 && enrichedCart[0].quantity === 1) {
        window.open(enrichedCart[0].product.checkoutUrl, "_blank", "noopener,noreferrer");
        return;
      }
      setCheckoutError("Network error connecting to Stripe Checkout. Please try again.");
    } finally {
      setCheckingOut(false);
    }
  };

  return (
    <div className="fixed inset-x-0 top-16 bottom-0 z-20 flex justify-end bg-[#2d1e12]/40 backdrop-blur-xs">
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#fffdf8] shadow-2xl"
        role="dialog"
        aria-label="Bennie Shopping Cart"
      >
        <div className="flex items-center justify-between border-b border-[#f0e2c6] bg-white px-5 py-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#fff3c4] text-[#f26a2e]">
              <ShoppingBag className="h-4 w-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#2d1e12]">Your Bennie Cart</h2>
              <p className="text-xs font-semibold text-[#6b4f39]">
                {cartCount === 0
                  ? "No items yet"
                  : `${cartCount} ${cartCount === 1 ? "item" : "items"} · Instant PDF downloads`}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            aria-label="Close shopping cart"
            className="rounded-full p-2 text-[#5c3d24] transition hover:bg-[#fff3c4]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {enrichedCart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#eaf6ff] text-[#2f96eb]">
                <Sparkles className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-[#2d1e12]">
                Your cart is ready for stories!
              </h3>
              <p className="mt-1.5 max-w-xs text-sm text-[#6b4f39]">
                Add Bennie&apos;s digital storybooks, printable maps, or family learning packs to
                check out in one easy Stripe order.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onBrowseBookshop();
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#2f96eb] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs transition hover:bg-[#1f80d4]"
              >
                <ShoppingBag className="h-4 w-4" />
                Explore Bookshop
              </button>
            </div>
          ) : (
            <div className="space-y-3.5">
              {enrichedCart.map(({ productId, quantity, product }) => (
                <div
                  key={productId}
                  className="flex gap-3.5 rounded-2xl border border-[#f0e2c6] bg-white p-3.5 shadow-2xs"
                >
                  <img
                    src={product.art}
                    alt={product.title}
                    className="h-20 w-20 shrink-0 rounded-xl bg-[#fff8e0] object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-extrabold leading-snug text-[#2d1e12]">
                          {product.title}
                        </h3>
                        <p className="mt-0.5 text-xs font-bold text-[#1f80d4]">
                          {product.priceLabel} each
                        </p>
                      </div>
                      <button
                        onClick={() => removeFromCart(productId)}
                        aria-label={`Remove ${product.title}`}
                        className="rounded-lg p-1 text-[#8c6a4a] hover:bg-rose-50 hover:text-rose-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center gap-1 rounded-full border border-[#e8d5b0] bg-[#fffaf0] px-1.5 py-0.5">
                        <button
                          onClick={() => updateCartQuantity(productId, quantity - 1)}
                          aria-label="Decrease quantity"
                          className="rounded-full p-1 text-[#5c3d24] hover:bg-[#ffe8a3]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-[20px] text-center text-xs font-extrabold text-[#2d1e12]">
                          {quantity}
                        </span>
                        <button
                          onClick={() => updateCartQuantity(productId, quantity + 1)}
                          aria-label="Increase quantity"
                          className="rounded-full p-1 text-[#5c3d24] hover:bg-[#ffe8a3]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <a
                        href={product.checkoutUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1f80d4] hover:underline"
                      >
                        Quick Buy
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
              <button
                onClick={clearCart}
                className="text-xs font-bold text-[#8c6a4a] hover:text-rose-600"
              >
                Clear cart
              </button>
            </div>
          )}
        </div>

        {enrichedCart.length > 0 && (
          <div className="border-t border-[#f0e2c6] bg-white p-5">
            <div className="flex items-center justify-between text-sm">
              <span className="font-bold text-[#5c3d24]">Subtotal</span>
              <span className="font-display text-2xl font-bold text-[#2d1e12]">
                ${(cartTotalCents / 100).toFixed(2)}
              </span>
            </div>
            <p className="mt-1 text-xs text-[#6b4f39]">
              Stripe Tax calculated automatically at checkout · Instant PDF download link right
              after payment.
            </p>
            {checkoutError && (
              <div className="mt-3 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-semibold text-amber-900">
                {checkoutError}
              </div>
            )}
            <button
              onClick={() => void handleCheckout()}
              disabled={checkingOut}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#f26a2e] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#dc561b] disabled:opacity-60"
            >
              <CreditCard className="h-4 w-4" />
              {checkingOut
                ? "Opening Secure Stripe Checkout..."
                : `Checkout Securely · $${(cartTotalCents / 100).toFixed(2)}`}
            </button>
            <div className="mt-3 flex items-center justify-center gap-1.5 text-[11px] font-bold text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Secure Stripe Checkout · Verified Instant Digital Delivery
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
