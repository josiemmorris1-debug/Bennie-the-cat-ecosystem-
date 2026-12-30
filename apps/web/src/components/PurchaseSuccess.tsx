import { useEffect, useState } from "react";
import { recordVerifiedOrder } from "../utils/commerceStore";
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Download,
  Loader2,
  RefreshCw,
  ShoppingBag,
  Sparkles,
} from "lucide-react";

interface VerifiedItem {
  productId: string;
  title: string;
  filename: string;
  description: string;
  pages: number;
}

interface VerifiedOrder {
  customerName: string | null;
  customerEmail: string | null;
  amountTotal: number | null;
  currency: string;
  items: VerifiedItem[];
}

interface PurchaseSuccessProps {
  sessionId: string | null;
  onReturnToShop: () => void;
  onStartReading: () => void;
}

export function PurchaseSuccess({
  sessionId,
  onReturnToShop,
  onStartReading,
}: PurchaseSuccessProps) {
  const [loading, setLoading] = useState(true);
  const [order, setOrder] = useState<VerifiedOrder | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  useEffect(() => {
    let cancelled = false;
    if (!sessionId) {
      setLoading(false);
      setError(
        "No Stripe Checkout session ID was found in this link. Return to your Stripe receipt or contact Bennie the Cat Media Co."
      );
      return;
    }

    setLoading(true);
    setError(null);

    fetch(`/.netlify/functions/verify-purchase?session_id=${encodeURIComponent(sessionId)}`)
      .then(async (resp) => {
        const data = (await resp.json().catch(() => null)) as
          | ({ ok?: boolean; message?: string } & Partial<VerifiedOrder>)
          | null;
        if (cancelled) return;
        if (!resp.ok || !data?.ok || !Array.isArray(data.items)) {
          setError(
            data?.message ??
              "We could not verify your payment automatically yet. Please click Refresh Verification."
          );
          setOrder(null);
          return;
        }
        const verified: VerifiedOrder = {
          customerName: data.customerName ?? null,
          customerEmail: data.customerEmail ?? null,
          amountTotal: typeof data.amountTotal === "number" ? data.amountTotal : null,
          currency: data.currency ?? "USD",
          items: data.items,
        };
        setOrder(verified);
        recordVerifiedOrder(
          {
            sessionId,
            purchasedAt: new Date().toISOString(),
            customerEmail: verified.customerEmail,
            amountTotalCents: verified.amountTotal ?? verified.items.length * 999,
            titles: verified.items.map((item) => item.title),
          },
          verified.items.map((item) => item.productId)
        );
      })
      .catch(() => {
        if (!cancelled) {
          setError("Could not reach the download verification service. Please try refreshing.");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [sessionId, refreshTick]);

  const formattedTotal =
    order?.amountTotal != null
      ? new Intl.NumberFormat("en-US", {
          style: "currency",
          currency: order.currency || "USD",
        }).format(order.amountTotal / 100)
      : null;

  return (
    <section className="mx-auto max-w-3xl space-y-6">
      <div className="storybook-paper overflow-hidden rounded-[2rem] border-2 border-[#dfc394] p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#d6b37a] bg-[#fff5db] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#9c4c1f]">
            <Sparkles className="h-3.5 w-3.5" />
            Bennie the Cat Media Co. · Instant Delivery
          </div>
          {order && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#e4f3e8] px-3 py-1 text-xs font-extrabold text-[#24593c]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Payment Verified
            </span>
          )}
        </div>

        <h1 className="font-display mt-4 text-3xl font-bold text-[#3d2817] sm:text-4xl">
          Thank You for Supporting Bennie the Cat!
        </h1>
        <p className="mt-2 text-sm font-medium leading-relaxed text-[#6c4f37]">
          {order?.customerName
            ? `Welcome to Whiskerly Woods, ${order.customerName}! Your digital keepsakes are unlocked below and ready to print or read right away.`
            : "Your Whiskerly Woods digital downloads are verified directly with Stripe and ready to save below."}
        </p>

        {loading && (
          <div className="mt-6 flex items-center gap-3 rounded-2xl border border-[#e3cba0] bg-[#fffdf7] p-5 text-sm font-bold text-[#5e432d]">
            <Loader2 className="h-5 w-5 animate-spin text-[#c85628]" />
            Verifying your Stripe receipt and unlocking your PDF downloads...
          </div>
        )}

        {!loading && error && (
          <div className="mt-6 space-y-4 rounded-2xl border border-[#e6b89c] bg-[#fff5ee] p-5">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#b84a1e]" />
              <div className="text-sm font-semibold text-[#6e3319]">{error}</div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => setRefreshTick((n) => n + 1)}
                className="inline-flex items-center gap-2 rounded-full bg-[#c85628] px-4 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#ad461e]"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Refresh Verification
              </button>
              <button
                onClick={onReturnToShop}
                className="inline-flex items-center gap-2 rounded-full border border-[#d6b888] bg-white px-4 py-3.5 text-sm font-extrabold text-[#4f3622] hover:bg-[#fff7e5]"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Back to Bookshop
              </button>
            </div>
          </div>
        )}

        {!loading && order && (
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#e3cba0] bg-[#fffdf7] px-4 py-3 text-xs font-bold text-[#6c4f37]">
              <span>
                Receipt: {order.customerEmail ?? "Verified Stripe Checkout"}
              </span>
              {formattedTotal && (
                <span className="rounded-full bg-[#f4e4c2] px-3 py-1 text-[#3d2817]">
                  Paid {formattedTotal}
                </span>
              )}
            </div>

            <div className="space-y-3">
              {order.items.map((item) => {
                const downloadHref = `/.netlify/functions/verify-purchase?session_id=${encodeURIComponent(
                  sessionId || ""
                )}&download=${encodeURIComponent(item.productId)}`;
                return (
                  <div
                    key={item.productId}
                    className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-[#dfc394] bg-white p-5 sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-lg font-bold text-[#3d2817]">
                          {item.title}
                        </h2>
                        <span className="rounded-full bg-[#eef6fb] px-2.5 py-0.5 text-[11px] font-extrabold text-[#2b628c]">
                          {item.pages} Pages · PDF
                        </span>
                      </div>
                      <p className="text-xs font-medium leading-relaxed text-[#6c4f37]">
                        {item.description}
                      </p>
                    </div>
                    <a
                      href={downloadHref}
                      download={item.filename}
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#2f5b4e] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#24483d]"
                    >
                      <Download className="h-4 w-4" />
                      Download PDF
                    </a>
                  </div>
                );
              })}
            </div>

            <p className="text-xs font-medium text-[#7b5d44]">
              Tip: Bookmark this page or save your PDFs right away to your device or cloud drive so
              you can print them anytime for home or classroom storytime.
            </p>
          </div>
        )}

        <div className="mt-7 flex flex-wrap gap-3 border-t border-[#ebd6b0] pt-5">
          <button
            onClick={onStartReading}
            className="inline-flex items-center gap-2 rounded-full bg-[#c85628] px-5 py-3.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#ad461e]"
          >
            <BookOpen className="h-4 w-4" />
            Read Bennie and the Lost Toy
          </button>
          <button
            onClick={onReturnToShop}
            className="inline-flex items-center gap-2 rounded-full border border-[#d6b888] bg-[#fffaf0] px-5 py-3.5 text-sm font-extrabold text-[#4f3622] hover:bg-[#f9ebd1]"
          >
            <ShoppingBag className="h-4 w-4" />
            Back to Bookshop
          </button>
        </div>
      </div>
    </section>
  );
}
