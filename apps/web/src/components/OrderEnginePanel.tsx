import { useMemo, useState } from "react";
import {
  AOE_META,
  BOOK_VOLUMES,
  COMMERCE_AI_AGENTS,
  CUSTOMER_JOURNEY_STEPS,
  ILLUSTRATIVE_CEO_DAILY_SNAPSHOT,
  KDP_SELECT_CAUTION,
  PERSONALIZED_BOOK_WORKFLOW,
  POD_PROVIDERS,
  STORE_PRODUCT_EDITIONS,
  calculateOrderEconomics,
  type BookPlanEntry,
} from "@bennie/canon";
import {
  Bot,
  Calculator,
  CheckCircle2,
  MessageCircle,
  Package,
  ShoppingBag,
  Sparkles,
  TrendingUp,
} from "lucide-react";

interface OrderEnginePanelProps {
  approvedBooks: BookPlanEntry[];
}

export function OrderEnginePanel({ approvedBooks }: OrderEnginePanelProps) {
  // Interactive Profit Calculator state (defaults to $14.99 / $8.25 / $6.74 / 45.0%)
  const [sellingPrice, setSellingPrice] = useState(14.99);
  const [printingCost, setPrintingCost] = useState(4.1);
  const [shippingCost, setShippingCost] = useState(3.15);
  const [processingFees, setProcessingFees] = useState(1.0);

  // Interactive Customer Assistant simulator state
  const [selectedBookNum, setSelectedBookNum] = useState(approvedBooks[0]?.bookNumber ?? 1);
  const [selectedVolumeNum, setSelectedVolumeNum] = useState(1);
  const [selectedEditionId, setSelectedEditionId] = useState(STORE_PRODUCT_EDITIONS[0].id);
  const [simulatedOrders, setSimulatedOrders] = useState<
    Array<{ id: string; itemLabel: string; editionLabel: string; price: number; expenses: number; contribution: number; instant: boolean }>
  >([]);

  const selectedBook =
    approvedBooks.find((b) => b.bookNumber === selectedBookNum) ?? approvedBooks[0] ?? null;
  const selectedVolume =
    BOOK_VOLUMES.find((v) => v.volumeNumber === selectedVolumeNum) ?? BOOK_VOLUMES[0];
  const selectedEdition =
    STORE_PRODUCT_EDITIONS.find((e) => e.id === selectedEditionId) ?? STORE_PRODUCT_EDITIONS[0];
  const isVolumeOrder = selectedEdition.format === "book-volume";
  const volumeApprovedCount = useMemo(
    () => approvedBooks.filter((b) => b.volumeNumber === selectedVolume.volumeNumber).length,
    [approvedBooks, selectedVolume.volumeNumber]
  );

  const calc = useMemo(
    () => calculateOrderEconomics(sellingPrice, printingCost, shippingCost, processingFees),
    [sellingPrice, printingCost, shippingCost, processingFees]
  );

  const selectedEditionEcon = useMemo(
    () =>
      calculateOrderEconomics(
        selectedEdition.samplePriceUsd,
        selectedEdition.samplePrintingCostUsd,
        selectedEdition.sampleShippingCostUsd,
        selectedEdition.sampleFeeCostUsd
      ),
    [selectedEdition]
  );

  const ceoSnapshot = useMemo(() => {
    const extraRevenue = simulatedOrders.reduce((s, o) => s + o.price, 0);
    const extraExpenses = simulatedOrders.reduce((s, o) => s + o.expenses, 0);
    const extraContribution = simulatedOrders.reduce((s, o) => s + o.contribution, 0);
    const extraDelivered = simulatedOrders.filter((o) => o.instant).length;
    const extraPrepared = simulatedOrders.filter((o) => !o.instant).length;
    return {
      todaysOrders: ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.todaysOrders + simulatedOrders.length,
      grossRevenueUsd: Number((ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.grossRevenueUsd + extraRevenue).toFixed(2)),
      directExpensesUsd: Number((ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.directExpensesUsd + extraExpenses).toFixed(2)),
      contributionUsd: Number((ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.contributionUsd + extraContribution).toFixed(2)),
      ordersDelivered: ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.ordersDelivered + extraDelivered,
      ordersInTransit: ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.ordersInTransit,
      ordersBeingPrepared: ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.ordersBeingPrepared + extraPrepared,
      exceptionsRequiringOwnerAttention:
        ILLUSTRATIVE_CEO_DAILY_SNAPSHOT.exceptionsRequiringOwnerAttention,
    };
  }, [simulatedOrders]);

  const loadEditionIntoCalculator = (editionId: string) => {
    const ed = STORE_PRODUCT_EDITIONS.find((e) => e.id === editionId);
    if (!ed) return;
    setSellingPrice(ed.samplePriceUsd);
    setPrintingCost(ed.samplePrintingCostUsd);
    setShippingCost(ed.sampleShippingCostUsd);
    setProcessingFees(ed.sampleFeeCostUsd);
  };

  const isVolumeReady = volumeApprovedCount === 25;
  const canSimulateOrder = isVolumeOrder ? isVolumeReady : Boolean(selectedBook);

  const simulateOrder = () => {
    if (!canSimulateOrder) return;
    const orderId = `AOE-${String(1001 + simulatedOrders.length)}`;
    const itemLabel = isVolumeOrder
      ? `Volume ${selectedVolume.volumeNumber}: ${selectedVolume.theme} (Books ${selectedVolume.bookRange})`
      : selectedBook!.title;
    setSimulatedOrders((prev) => [
      {
        id: orderId,
        itemLabel,
        editionLabel: selectedEdition.label,
        price: selectedEditionEcon.sellingPrice,
        expenses: selectedEditionEcon.directExpenses,
        contribution: selectedEditionEcon.contribution,
        instant: selectedEdition.fulfillmentType === "digital-instant",
      },
      ...prev,
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Banner + CEO Daily Snapshot */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-emerald-900">
              <ShoppingBag className="h-3.5 w-3.5" />
              {AOE_META.componentId} · {AOE_META.name}
            </div>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#2b241d]">
              CEO Daily Operations Snapshot (Illustrative)
            </h2>
            <p className="mt-1 text-xs text-[#6b5d4d] max-w-3xl">{AOE_META.purpose}</p>
          </div>
          {simulatedOrders.length > 0 && (
            <button
              onClick={() => setSimulatedOrders([])}
              className="rounded-full border border-[#dfd2bc] bg-white px-3.5 py-1.5 text-xs font-bold text-[#574a3c] hover:bg-[#f3eadb]"
            >
              Reset Simulated Orders ({simulatedOrders.length})
            </button>
          )}
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Today's Orders", value: String(ceoSnapshot.todaysOrders), sub: `${ceoSnapshot.ordersDelivered} delivered · ${ceoSnapshot.ordersInTransit} transit · ${ceoSnapshot.ordersBeingPrepared} prep` },
            { label: "Gross Revenue", value: `$${ceoSnapshot.grossRevenueUsd.toFixed(2)}`, sub: "Reconciled via Finance AI" },
            { label: "Direct Expenses", value: `$${ceoSnapshot.directExpensesUsd.toFixed(2)}`, sub: "POD printing, shipping & fees" },
            { label: "Contribution", value: `$${ceoSnapshot.contributionUsd.toFixed(2)}`, sub: `${ceoSnapshot.exceptionsRequiringOwnerAttention} owner exceptions` },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-2xl border border-[#ebe0ce] bg-white p-4">
              <div className="font-display text-2xl font-bold text-[#2b241d]">{kpi.value}</div>
              <div className="text-xs font-extrabold text-emerald-800">{kpi.label}</div>
              <div className="mt-0.5 text-[11px] text-[#7c6b58]">{kpi.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Profit Calculator + Customer Assistant Simulator */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Book Order Profit Calculator */}
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-4">
          <div className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-blue-600" />
            <h3 className="font-display text-xl font-bold text-[#2b241d]">
              Book Order Profit Calculator
            </h3>
          </div>
          <p className="text-xs text-[#6b5d4d]">
            Adjust hypothetical prices and costs (or load any catalog edition) to inspect unit
            contribution before overhead and taxes.
          </p>

          <div className="flex flex-wrap gap-1.5">
            {STORE_PRODUCT_EDITIONS.map((ed) => (
              <button
                key={ed.id}
                onClick={() => loadEditionIntoCalculator(ed.id)}
                className="rounded-full border border-[#e3d4bc] bg-white px-2.5 py-1 text-[11px] font-bold text-[#574a3c] hover:bg-[#f3eadb]"
              >
                {ed.label.split(" (")[0]} (${ed.samplePriceUsd.toFixed(2)})
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Book selling price ($)", value: sellingPrice, set: setSellingPrice },
              { label: "Printing cost ($)", value: printingCost, set: setPrintingCost },
              { label: "Shipping cost ($)", value: shippingCost, set: setShippingCost },
              { label: "Processing & fees ($)", value: processingFees, set: setProcessingFees },
            ].map((field) => (
              <label key={field.label} className="block">
                <span className="text-xs font-bold text-[#574a3c]">{field.label}</span>
                <input
                  type="number"
                  step="0.05"
                  min="0"
                  value={field.value}
                  onChange={(e) => field.set(Number(e.target.value) || 0)}
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-sm font-bold text-[#2b241d] focus:border-blue-500 focus:outline-none"
                />
              </label>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 rounded-2xl bg-blue-50/80 border border-blue-200 p-4 text-center">
            <div>
              <div className="text-[11px] font-bold text-blue-800">Gross Revenue</div>
              <div className="font-display text-lg font-bold text-[#2b241d]">
                ${calc.sellingPrice.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-blue-800">Direct Expenses</div>
              <div className="font-display text-lg font-bold text-[#2b241d]">
                ${calc.directExpenses.toFixed(2)}
              </div>
            </div>
            <div>
              <div className="text-[11px] font-bold text-emerald-800">
                Contribution ({calc.marginPercent.toFixed(1)}%)
              </div>
              <div className="font-display text-lg font-bold text-emerald-700">
                ${calc.contribution.toFixed(2)}
              </div>
            </div>
          </div>
        </div>

        {/* Bennie Customer Assistant Simulator */}
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-4">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-purple-600" />
            <h3 className="font-display text-xl font-bold text-[#2b241d]">
              Bennie Customer Assistant Simulator
            </h3>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {isVolumeOrder ? (
              <label className="block">
                <span className="text-xs font-bold text-[#574a3c]">Requested 25-Book Volume</span>
                <select
                  value={selectedVolumeNum}
                  onChange={(e) => setSelectedVolumeNum(Number(e.target.value))}
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-xs font-bold text-[#2b241d]"
                >
                  {BOOK_VOLUMES.map((v) => (
                    <option key={v.volumeNumber} value={v.volumeNumber}>
                      Vol {v.volumeNumber} ({v.bookRange}): {v.theme}
                    </option>
                  ))}
                </select>
              </label>
            ) : (
              <label className="block">
                <span className="text-xs font-bold text-[#574a3c]">
                  Requested Approved Book ({approvedBooks.length} Approved)
                </span>
                <select
                  value={selectedBook?.bookNumber ?? ""}
                  onChange={(e) => setSelectedBookNum(Number(e.target.value))}
                  disabled={approvedBooks.length === 0}
                  className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-xs font-bold text-[#2b241d] disabled:opacity-50"
                >
                  {approvedBooks.length === 0 ? (
                    <option value="">No approved books in registry</option>
                  ) : (
                    approvedBooks.map((b) => (
                      <option key={b.bookNumber} value={b.bookNumber}>
                        BOOK {String(b.bookNumber).padStart(3, "0")}: {b.title}
                      </option>
                    ))
                  )}
                </select>
              </label>
            )}
            <label className="block">
              <span className="text-xs font-bold text-[#574a3c]">Product Format</span>
              <select
                value={selectedEditionId}
                onChange={(e) => setSelectedEditionId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-white px-3 py-2 text-xs font-bold text-[#2b241d]"
              >
                {STORE_PRODUCT_EDITIONS.map((ed) => (
                  <option key={ed.id} value={ed.id}>
                    {ed.label} (${ed.samplePriceUsd.toFixed(2)})
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Conversational Preview */}
          <div className="space-y-2 rounded-2xl border border-[#ebe0ce] bg-[#faf5eb] p-4 text-xs">
            <div className="rounded-xl bg-white p-2.5 text-[#2b241d]">
              <strong>Customer:</strong> Hi! I would like to buy{" "}
              <em>
                {isVolumeOrder
                  ? `Volume ${selectedVolume.volumeNumber}: ${selectedVolume.theme} (Books ${selectedVolume.bookRange})`
                  : (selectedBook?.title ?? "a Bennie book")}
              </em>{" "}
              in <strong>{selectedEdition.label}</strong> format.
            </div>
            <div className="rounded-xl bg-blue-600 p-2.5 text-white">
              <strong>Bennie AI:</strong>{" "}
              {isVolumeOrder ? (
                isVolumeReady ? (
                  <>
                    Bennie Keeper verified all 25/25 approved books in Volume{" "}
                    {selectedVolume.volumeNumber} and Sales AI confirmed the sample collection price
                    of <strong>${selectedEdition.samplePriceUsd.toFixed(2)}</strong>.
                  </>
                ) : (
                  <>
                    Volume {selectedVolume.volumeNumber} currently has{" "}
                    <strong>{volumeApprovedCount}/25</strong> approved books. All 25 books must be
                    approved in the Book Registry before simulating a full volume order.
                  </>
                )
              ) : selectedBook ? (
                <>
                  Bennie Keeper verified approved edition BOOK{" "}
                  {String(selectedBook.bookNumber).padStart(3, "0")} and Sales AI confirmed the
                  sample catalog price of{" "}
                  <strong>${selectedEdition.samplePriceUsd.toFixed(2)}</strong>.
                </>
              ) : (
                <>No approved book edition is currently available in the registry.</>
              )}{" "}
              Automated action: <em>{selectedEdition.automatedAction}</em>.
            </div>
          </div>

          <button
            onClick={simulateOrder}
            disabled={!canSimulateOrder}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-xs transition hover:bg-emerald-700 disabled:opacity-50"
          >
            <TrendingUp className="h-4 w-4" />
            Simulate Authorized Order (+${selectedEditionEcon.sellingPrice.toFixed(2)} Gross / +$
            {selectedEditionEcon.contribution.toFixed(2)} Contribution)
          </button>

          {simulatedOrders.length > 0 && (
            <div className="space-y-1.5 max-h-28 overflow-y-auto">
              {simulatedOrders.map((o) => (
                <div
                  key={o.id}
                  className="flex items-center justify-between rounded-xl bg-emerald-50 px-3 py-1.5 text-xs text-emerald-950"
                >
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    {o.id} · {o.itemLabel} ({o.editionLabel.split(" (")[0]})
                  </span>
                  <span className="font-mono font-bold">+${o.contribution.toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 9-Step Customer Journey + 9 Commerce AI Agents */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-amber-600" />
            <h3 className="font-display text-lg font-bold text-[#2b241d]">
              9-Step Autonomous Customer Journey
            </h3>
          </div>
          <ol className="space-y-1.5 text-xs text-[#4f4337]">
            {CUSTOMER_JOURNEY_STEPS.map((step, i) => (
              <li
                key={step}
                className="flex items-center gap-2.5 rounded-xl border border-[#efe5d5] bg-white px-3 py-2 font-semibold"
              >
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-extrabold text-white">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <Bot className="h-5 w-5 text-indigo-600" />
            <h3 className="font-display text-lg font-bold text-[#2b241d]">
              9 Commerce &amp; Fulfillment AI Agents
            </h3>
          </div>
          <div className="space-y-2">
            {COMMERCE_AI_AGENTS.map((agent) => (
              <div
                key={agent.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#efe5d5] bg-white px-3 py-2 text-xs"
              >
                <div>
                  <span className="font-extrabold text-[#2b241d]">{agent.name}:</span>{" "}
                  <span className="text-[#574a3c]">{agent.assignedTask}</span>
                </div>
                <span className="shrink-0 rounded-full bg-[#f3eadb] px-2 py-0.5 text-[10px] font-bold uppercase text-[#5c5042]">
                  {agent.stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dual Print-on-Demand Providers (KDP + Lulu Direct + Future) */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs space-y-4">
        <div>
          <h3 className="font-display text-lg font-bold text-[#2b241d]">
            Print-on-Demand Fulfillment Strategy (Amazon KDP + Lulu Direct)
          </h3>
          <p className="mt-1 text-xs text-[#6b5d4d]">
            Launch on Amazon KDP using your existing account for zero-inventory Amazon marketplace
            sales, then activate Lulu Direct for independent Bennie website/app checkout and
            API-powered personalized book orders.
          </p>
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          {POD_PROVIDERS.map((p) => (
            <div key={p.id} className="rounded-2xl border border-[#ebe0ce] bg-white p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base font-bold text-[#2b241d]">{p.name}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${
                    p.recommendation === "Launch Provider"
                      ? "bg-emerald-100 text-emerald-800"
                      : p.recommendation === "Phase 2 Direct Store"
                        ? "bg-blue-100 text-blue-800"
                        : "bg-[#f3eadb] text-[#5c5042]"
                  }`}
                >
                  {p.recommendation}
                </span>
              </div>
              <div className="mt-1 font-bold text-blue-700">{p.bestUse}</div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] text-[#574a3c]">
                <span className="rounded-full bg-[#faf4e8] px-2 py-0.5 font-semibold">
                  Direct Checkout: {p.independentCheckout ? "Yes" : "No"}
                </span>
                <span className="rounded-full bg-[#faf4e8] px-2 py-0.5 font-semibold">
                  Personalized API: {p.personalizedApi ? "Yes" : "No"}
                </span>
                <span className="rounded-full bg-[#faf4e8] px-2 py-0.5 font-semibold">
                  {p.brandedFulfillment}
                </span>
              </div>
              <p className="mt-2 text-[#574a3c] leading-relaxed">{p.notes}</p>
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-950">
          {KDP_SELECT_CAUTION}
        </div>
      </div>

      {/* Personalized Book 10-Step Workflow */}
      <div className="rounded-3xl border border-purple-200 bg-purple-50/40 p-5 space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-700" />
          <h3 className="font-display text-lg font-bold text-purple-950">
            Personalized Bennie Book Pipeline (Owner-Approved Templates &amp; Child-Safety Guardrails)
          </h3>
        </div>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
          {PERSONALIZED_BOOK_WORKFLOW.map((step, i) => (
            <div
              key={step}
              className="rounded-2xl border border-purple-200 bg-white p-3 text-xs text-[#4f4337]"
            >
              <div className="font-extrabold text-purple-700">Step {i + 1}</div>
              <div className="mt-0.5 font-semibold">{step}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
