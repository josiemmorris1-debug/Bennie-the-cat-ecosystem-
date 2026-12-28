import type {
  AosAgentRole,
  AosDepartmentSummary,
  AosProgramItem,
  BibleDivision,
  BookProductionStep,
} from "./types";

/**
 * BENNIE-AOS-001 — Bennie Autonomous Operations Standard
 * Governs the 12 Bennie the Cat Bible divisions, 30 logical AI workforce roles,
 * 14-step automated book production pipeline, 10 non-negotiable AI rules,
 * and the BENNIE-001 through BENNIE-012 build roadmap.
 */
export const AOS_META = {
  standardId: "BENNIE-AOS-001",
  name: "Bennie Autonomous Operations Standard",
  executiveAuthority: "Josie Morris — Founder & CEO",
  centralCoordinator: "Bennie Master AI",
  workforceConfigured: 30,
  bookCollectionTarget: 250,
  operatingSchedule: "24/7",
  routineOwnerInvolvement: "Minimal",
  bibleRule:
    "Every AI agent must read the relevant approved Bennie the Cat Bible records before beginning a task. If an instruction contradicts the Bible, the system must stop the affected task rather than invent new canon.",
  workforceNote:
    "These are 30 logical agent roles coordinated under Bennie Master AI; they do not require 30 separate paid AI subscriptions.",
} as const;

export const BIBLE_DIVISIONS: BibleDivision[] = [
  { id: "character", name: "Character Bible", governs: "Appearance, personality and relationships", status: "active-canon" },
  { id: "location", name: "Location Bible", governs: "Homes, landmarks, geography and trails", status: "active-canon" },
  { id: "story", name: "Story Bible", governs: "Approved stories, themes and continuity", status: "active-canon" },
  { id: "illustration", name: "Illustration Bible", governs: "Colors, watercolor style and character consistency", status: "active-canon" },
  { id: "emotional-learning", name: "Emotional Learning Bible", governs: "Lessons, feelings and coping skills", status: "active-canon" },
  { id: "publishing", name: "Publishing Bible", governs: "Page counts, dimensions and book structure", status: "active-canon" },
  { id: "brand", name: "Brand Bible", governs: "Logos, typography and brand identity", status: "planned-expansion" },
  { id: "education", name: "Education Bible", governs: "Age-appropriate learning standards", status: "active-canon" },
  { id: "media", name: "Media Bible", governs: "Animation, videos, voices and games", status: "planned-expansion" },
  { id: "business", name: "Business Bible", governs: "Products, prices and operational rules", status: "active-canon" },
  { id: "safety", name: "Safety Bible", governs: "Child safety, privacy and content standards", status: "planned-expansion" },
  { id: "ai-operations", name: "AI Operations Bible", governs: "Agent permissions and responsibilities", status: "active-canon" },
];

export const AOS_AI_WORKFORCE_30: AosAgentRole[] = [
  { number: 1, id: "bennie-master-ai", name: "Bennie Master AI", department: "Management", responsibility: "Central ecosystem coordination", readsBibleDivisions: ["AI Operations Bible", "Business Bible"] },
  { number: 2, id: "bennie-keeper", name: "Bennie Keeper", department: "Management", responsibility: "Bible enforcement and continuity", readsBibleDivisions: ["Character Bible", "Location Bible", "Story Bible"] },
  { number: 3, id: "story-spark", name: "Story Spark", department: "Publishing", responsibility: "Main story writing", readsBibleDivisions: ["Character Bible", "Story Bible", "Location Bible"] },
  { number: 4, id: "little-tales", name: "Little Tales", department: "Publishing", responsibility: "Short story production", readsBibleDivisions: ["Story Bible", "Character Bible"] },
  { number: 5, id: "heartlight", name: "Heartlight", department: "Education", responsibility: "Emotional learning", readsBibleDivisions: ["Emotional Learning Bible", "Character Bible"] },
  { number: 6, id: "bluebow", name: "BlueBow", department: "Illustration", responsibility: "Illustration creation", readsBibleDivisions: ["Illustration Bible", "Character Bible"] },
  { number: 7, id: "canvas", name: "Canvas", department: "Illustration", responsibility: "Illustration quality control", readsBibleDivisions: ["Illustration Bible", "Character Bible"] },
  { number: 8, id: "page", name: "Page", department: "Publishing", responsibility: "Book design and formatting", readsBibleDivisions: ["Publishing Bible", "Brand Bible"] },
  { number: 9, id: "proofreader", name: "Proofreader", department: "Publishing", responsibility: "Grammar and editorial checks", readsBibleDivisions: ["Story Bible", "Education Bible"] },
  { number: 10, id: "atlas", name: "Atlas", department: "Publishing", responsibility: "World geography and maps", readsBibleDivisions: ["Location Bible"] },
  { number: 11, id: "publisher", name: "Publisher", department: "Publishing", responsibility: "Publication preparation", readsBibleDivisions: ["Publishing Bible", "Business Bible"] },
  { number: 12, id: "audiopaws", name: "AudioPaws", department: "Publishing", responsibility: "Audiobook production", readsBibleDivisions: ["Media Bible", "Story Bible"] },
  { number: 13, id: "motionpaws", name: "MotionPaws", department: "Illustration", responsibility: "Animation and video", readsBibleDivisions: ["Media Bible", "Illustration Bible"] },
  { number: 14, id: "melody", name: "Melody", department: "Education", responsibility: "Original music and sound", readsBibleDivisions: ["Media Bible", "Emotional Learning Bible"] },
  { number: 15, id: "playpaws", name: "PlayPaws", department: "Education", responsibility: "Educational games", readsBibleDivisions: ["Education Bible", "Media Bible"] },
  { number: 16, id: "teacher", name: "Teacher", department: "Education", responsibility: "Educational resources", readsBibleDivisions: ["Education Bible", "Emotional Learning Bible"] },
  { number: 17, id: "builder", name: "Builder", department: "Website & App", responsibility: "Software engineering", readsBibleDivisions: ["AI Operations Bible", "Safety Bible"] },
  { number: 18, id: "webkeeper", name: "WebKeeper", department: "Website & App", responsibility: "Website operations", readsBibleDivisions: ["Brand Bible", "Safety Bible"] },
  { number: 19, id: "appkeeper", name: "AppKeeper", department: "Website & App", responsibility: "Mobile app operations", readsBibleDivisions: ["Media Bible", "Safety Bible"] },
  { number: 20, id: "shopkeeper", name: "ShopKeeper", department: "Sales", responsibility: "Online store management", readsBibleDivisions: ["Business Bible", "Brand Bible"] },
  { number: 21, id: "salespaws", name: "SalesPaws", department: "Sales", responsibility: "Sales operations", readsBibleDivisions: ["Business Bible"] },
  { number: 22, id: "carepaws", name: "CarePaws", department: "Customer Service", responsibility: "Customer service", readsBibleDivisions: ["Business Bible", "Safety Bible"] },
  { number: 23, id: "orderpaws", name: "OrderPaws", department: "Fulfillment", responsibility: "Order processing", readsBibleDivisions: ["Business Bible", "Publishing Bible"] },
  { number: 24, id: "deliverypaws", name: "DeliveryPaws", department: "Fulfillment", responsibility: "Fulfillment and tracking", readsBibleDivisions: ["Business Bible"] },
  { number: 25, id: "sunny", name: "Sunny", department: "Marketing", responsibility: "Marketing and promotions", readsBibleDivisions: ["Brand Bible", "Business Bible"] },
  { number: 26, id: "socialpaws", name: "SocialPaws", department: "Marketing", responsibility: "Social media operations", readsBibleDivisions: ["Brand Bible", "Safety Bible"] },
  { number: 27, id: "treasurypaws", name: "TreasuryPaws", department: "Finance", responsibility: "Financial recording", readsBibleDivisions: ["Business Bible"] },
  { number: 28, id: "guardian", name: "Guardian", department: "Security & Compliance", responsibility: "Security and child safety", readsBibleDivisions: ["Safety Bible", "AI Operations Bible"] },
  { number: 29, id: "compliancepaws", name: "CompliancePaws", department: "Security & Compliance", responsibility: "Compliance monitoring", readsBibleDivisions: ["Safety Bible", "AI Operations Bible"] },
  { number: 30, id: "auditor", name: "Auditor", department: "Security & Compliance", responsibility: "Independent operational verification", readsBibleDivisions: ["AI Operations Bible", "Business Bible"] },
];

export const BOOK_PRODUCTION_PIPELINE_14: BookProductionStep[] = [
  { step: 1, title: "Retrieve next approved book", ownerAgent: "Bennie Master AI", detail: "Select the next approved title from the 250-book registry." },
  { step: 2, title: "Read approved Bibles", ownerAgent: "Bennie Keeper", detail: "Load Character, Story, and Location Bible records before writing begins." },
  { step: 3, title: "Create main story", ownerAgent: "Story Spark", detail: "Draft the main story with Heartlight emotional learning cues." },
  { step: 4, title: "Create three short stories", ownerAgent: "Little Tales", detail: "Produce three 3-page short stories aligned with the volume theme." },
  { step: 5, title: "Create two Paws Pages", ownerAgent: "Teacher", detail: "Build two interactive phonics, vocabulary, or reflection Paws Pages." },
  { step: 6, title: "Generate character illustrations", ownerAgent: "BlueBow", detail: "Render soft whimsical watercolor art matching Bennie's Protected Identity." },
  { step: 7, title: "Attach five-page atlas", ownerAgent: "Atlas", detail: "Attach fixed Whiskerly Woods back-of-book atlas with story route highlight." },
  { step: 8, title: "Check appearance & geography", ownerAgent: "Canvas & Bennie Keeper", detail: "Verify Bennie's bow, gold pendant, paw tips, and fixed LOC coordinates.", qaGate: true },
  { step: 9, title: "Proofread & validate education", ownerAgent: "Proofreader & Teacher", detail: "Verify grammar, early-reader pacing, and age-appropriate standards.", qaGate: true },
  { step: 10, title: "Format 24-page book & cover", ownerAgent: "Page", detail: "Assemble print-ready 24-page interior layout and full-bleed cover." },
  { step: 11, title: "Validate provider print specs", ownerAgent: "Page & Publisher", detail: "Validate PDF bleed, Premium Color, and trim size for KDP / Lulu Direct.", qaGate: true },
  { step: 12, title: "Prepare publishing package", ownerAgent: "Publisher & Sunny", detail: "Compile metadata, ISBN/listing copy, and approved promotional assets." },
  { step: 13, title: "Release via authorized workflow", ownerAgent: "Publisher", detail: "Publish only through owner-authorized publishing workflow and gates." },
  { step: 14, title: "Monitor sales & queue next book", ownerAgent: "TreasuryPaws & Master AI", detail: "Track verified sales, reconcile royalties, and queue the next approved title." },
];

export const AOS_DEPARTMENTS_10: AosDepartmentSummary[] = [
  { department: "Publishing", responsibilities: "Produce and prepare books continuously" },
  { department: "Marketing", responsibilities: "Create and schedule approved campaigns" },
  { department: "Sales", responsibilities: "Process incoming orders" },
  { department: "Customer service", responsibilities: "Answer questions and resolve routine issues" },
  { department: "Fulfillment", responsibilities: "Coordinate printing, delivery and tracking" },
  { department: "Finance", responsibilities: "Reconcile transactions and calculate actual profits" },
  { department: "Website", responsibilities: "Monitor functionality and correct routine errors" },
  { department: "Education", responsibilities: "Create approved learning materials" },
  { department: "Security", responsibilities: "Detect suspicious activity and restrict unsafe actions" },
  { department: "Management", responsibilities: "Prioritize work and coordinate all agents" },
];

export const AI_OPERATING_RULES_10: string[] = [
  "Follow the latest approved Bennie the Cat Bible.",
  "Communicate with other authorized agents.",
  "Maintain accurate records of its activities.",
  "Protect Josie's intellectual property.",
  "Correct errors automatically where permitted.",
  "Never fabricate sales, revenue or completed work.",
  "Never expose children's personal information unnecessarily.",
  "Stay within authorized budgets and permissions.",
  "Escalate unresolved problems.",
  "Preserve approved content and previous versions.",
];

export const AOS_PROGRAM_ROADMAP_12: AosProgramItem[] = [
  { code: "BENNIE-001", system: "Universal Bible and Canon Engine", priority: "Priority 1", foundationStatus: "in-repo-foundation" },
  { code: "BENNIE-002", system: "Master AI Orchestration Engine", priority: "Core Foundation", foundationStatus: "in-repo-foundation" },
  { code: "BENNIE-003", system: "Thirty-Agent Workforce", priority: "Core Foundation", foundationStatus: "in-repo-foundation" },
  { code: "BENNIE-004", system: "Automated 250-Book Production Engine", priority: "Core Foundation", foundationStatus: "in-repo-foundation" },
  { code: "BENNIE-005", system: "Amazon KDP Publishing Workflow", priority: "Planned Live Automation", foundationStatus: "in-repo-foundation" },
  { code: "BENNIE-006", system: "Lulu Direct Fulfillment Integration", priority: "Planned Live Automation", foundationStatus: "planned" },
  { code: "BENNIE-007", system: "Autonomous Order Engine", priority: "Core Foundation", foundationStatus: "in-repo-foundation" },
  { code: "BENNIE-008", system: "Customer Service Engine", priority: "Planned Live Automation", foundationStatus: "planned" },
  { code: "BENNIE-009", system: "Marketing Automation Engine", priority: "Planned Live Automation", foundationStatus: "planned" },
  { code: "BENNIE-010", system: "Financial Management Engine", priority: "Planned Live Automation", foundationStatus: "planned" },
  { code: "BENNIE-011", system: "Security and Compliance Engine", priority: "Planned Live Automation", foundationStatus: "planned" },
  { code: "BENNIE-012", system: "Executive Monitoring Dashboard", priority: "Core Foundation", foundationStatus: "in-repo-foundation" },
];
