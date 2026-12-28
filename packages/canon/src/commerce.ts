import type {
  CommerceAiAgent,
  OrderEconomics,
  StoreProductEdition,
} from "./types";

export const AOE_META = {
  componentId: "BENNIE-AOE-001",
  name: "Bennie Autonomous Order Engine",
  purpose:
    "Commercial operating layer between Bennie Public World and Bennie Master Studio managing customer requests, checkout, print-on-demand/digital fulfillment, customer support, and financial reconciliation.",
};

export const CUSTOMER_JOURNEY_STEPS: string[] = [
  "Customer visits website or app",
  "Bennie AI receives the request",
  "AI locates the requested book",
  "Customer selects product and format",
  "Customer authorizes payment",
  "Order is sent for fulfillment",
  "Book is shipped to customer",
  "Delivery is confirmed",
  "Master Studio updates financial records",
];

export const COMMERCE_AI_AGENTS: CommerceAiAgent[] = [
  {
    id: "customer-service-ai",
    name: "Customer Service AI",
    assignedTask: "Understands the customer's request",
    stage: "request",
  },
  {
    id: "bennie-keeper-commerce",
    name: "Bennie Keeper",
    assignedTask: "Verifies the correct approved book edition",
    stage: "verification",
  },
  {
    id: "sales-ai",
    name: "Sales AI",
    assignedTask: "Retrieves pricing and product availability",
    stage: "verification",
  },
  {
    id: "payment-ai",
    name: "Payment AI",
    assignedTask: "Coordinates authorized checkout and payment verification",
    stage: "checkout",
  },
  {
    id: "fulfillment-ai",
    name: "Fulfillment AI",
    assignedTask: "Routes the order to the printing or shipping provider",
    stage: "fulfillment",
  },
  {
    id: "logistics-ai",
    name: "Logistics AI",
    assignedTask: "Monitors shipping and tracking",
    stage: "fulfillment",
  },
  {
    id: "finance-ai",
    name: "Finance AI",
    assignedTask: "Records revenue, expenses and profit",
    stage: "finance",
  },
  {
    id: "sunny-commerce",
    name: "Sunny",
    assignedTask: "Handles approved customer communications",
    stage: "fulfillment",
  },
  {
    id: "master-studio-ai",
    name: "Master Studio AI",
    assignedTask: "Supervises the entire workflow",
    stage: "supervision",
  },
];

export const STORE_PRODUCT_EDITIONS: StoreProductEdition[] = [
  {
    id: "ed-printed-book",
    format: "printed-storybook",
    label: "Printed Storybook (Print-on-Demand)",
    fulfillmentType: "print-on-demand",
    automatedAction: "Send approved print-ready file to POD fulfillment provider",
    samplePriceUsd: 14.99,
    samplePrintingCostUsd: 4.1,
    sampleShippingCostUsd: 3.15,
    sampleFeeCostUsd: 1.0,
  },
  {
    id: "ed-ebook",
    format: "ebook",
    label: "Ebook",
    fulfillmentType: "digital-instant",
    automatedAction: "Deliver secure digital access",
    samplePriceUsd: 6.99,
    samplePrintingCostUsd: 0,
    sampleShippingCostUsd: 0,
    sampleFeeCostUsd: 0.5,
  },
  {
    id: "ed-audiobook",
    format: "audiobook",
    label: "Audiobook",
    fulfillmentType: "digital-instant",
    automatedAction: "Unlock the audiobook player",
    samplePriceUsd: 8.99,
    samplePrintingCostUsd: 0,
    sampleShippingCostUsd: 0,
    sampleFeeCostUsd: 0.56,
  },
  {
    id: "ed-coloring-pdf",
    format: "coloring-pdf",
    label: "Coloring Book PDF",
    fulfillmentType: "digital-instant",
    automatedAction: "Provide the purchased download",
    samplePriceUsd: 4.99,
    samplePrintingCostUsd: 0,
    sampleShippingCostUsd: 0,
    sampleFeeCostUsd: 0.44,
  },
  {
    id: "ed-worksheet",
    format: "educational-worksheet",
    label: "Educational Worksheet",
    fulfillmentType: "digital-instant",
    automatedAction: "Deliver the requested resource",
    samplePriceUsd: 3.99,
    samplePrintingCostUsd: 0,
    sampleShippingCostUsd: 0,
    sampleFeeCostUsd: 0.41,
  },
  {
    id: "ed-membership",
    format: "membership",
    label: "Family Membership",
    fulfillmentType: "digital-instant",
    automatedAction: "Activate the subscribed features",
    samplePriceUsd: 9.99,
    samplePrintingCostUsd: 0,
    sampleShippingCostUsd: 0,
    sampleFeeCostUsd: 0.59,
  },
  {
    id: "ed-personalized",
    format: "personalized-book",
    label: "Personalized Bennie Book",
    fulfillmentType: "personalized-pod",
    automatedAction: "Run 10-step Story Spark → Bennie Keeper → Heartlight → BlueBow → Page → Preview workflow",
    samplePriceUsd: 29.99,
    samplePrintingCostUsd: 6.5,
    sampleShippingCostUsd: 3.75,
    sampleFeeCostUsd: 1.45,
  },
  {
    id: "ed-merchandise",
    format: "merchandise",
    label: "Physical Merchandise (POD)",
    fulfillmentType: "print-on-demand",
    automatedAction: "Send to the fulfillment provider",
    samplePriceUsd: 19.99,
    samplePrintingCostUsd: 7.5,
    sampleShippingCostUsd: 4.25,
    sampleFeeCostUsd: 1.15,
  },
  {
    id: "ed-volume",
    format: "book-volume",
    label: "Complete Book Volume (25 Books)",
    fulfillmentType: "print-on-demand",
    automatedAction: "Fulfill the selected collection",
    samplePriceUsd: 249.0,
    samplePrintingCostUsd: 95.0,
    sampleShippingCostUsd: 18.0,
    sampleFeeCostUsd: 7.5,
  },
];

export const PERSONALIZED_BOOK_WORKFLOW: string[] = [
  "Customer selects an approved personalization option",
  "Story Spark prepares the personalized story",
  "Bennie Keeper checks character and world consistency",
  "Heartlight checks age-appropriate educational content",
  "BlueBow prepares the illustrations",
  "Page formats the book",
  "Quality-control checks verify text, artwork and layout",
  "Customer reviews the preview",
  "Customer authorizes the purchase",
  "Approved book is delivered digitally or printed",
];

export const ILLUSTRATIVE_CEO_DAILY_SNAPSHOT = {
  todaysOrders: 25,
  grossRevenueUsd: 374.75,
  directExpensesUsd: 206.25,
  contributionUsd: 168.5,
  ordersDelivered: 15,
  ordersInTransit: 7,
  ordersBeingPrepared: 3,
  exceptionsRequiringOwnerAttention: 0,
};

export function calculateOrderEconomics(
  sellingPrice: number,
  printingCost: number,
  shippingCost: number,
  processingFees: number
): OrderEconomics {
  const safePrice = Math.max(0, sellingPrice);
  const safePrint = Math.max(0, printingCost);
  const safeShip = Math.max(0, shippingCost);
  const safeFees = Math.max(0, processingFees);
  const directExpenses = Number((safePrint + safeShip + safeFees).toFixed(2));
  const contribution = Number((safePrice - directExpenses).toFixed(2));
  const marginPercent =
    safePrice > 0 ? Number(((contribution / safePrice) * 100).toFixed(1)) : 0;

  return {
    sellingPrice: Number(safePrice.toFixed(2)),
    printingCost: Number(safePrint.toFixed(2)),
    shippingCost: Number(safeShip.toFixed(2)),
    processingFees: Number(safeFees.toFixed(2)),
    directExpenses,
    contribution,
    marginPercent,
  };
}
