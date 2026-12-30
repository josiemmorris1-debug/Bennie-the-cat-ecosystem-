import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  AI_APPROVAL_TIERS,
  BENNIE_BUILDER_AI_AGENTS,
  BOOK_REGISTRY_250,
  BOOK_VOLUMES,
  ECOSYSTEM_META,
  INITIAL_OWNER_APPROVAL_QUEUE,
  KDP_PRINT_COMPATIBILITY_SPECS,
  STANDARD_BOOK_FORMAT_24P,
  type ApprovalTier,
  type AutonomousBookPackage,
  type BookApprovalStatus,
  type OwnerApprovalTask,
} from "@bennie/canon";
import {
  AlertTriangle,
  BookMarked,
  Bot,
  CheckCircle2,
  Cpu,
  Crown,
  Download,
  FileText,
  Palette,
  RotateCcw,
  Search,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import { AOSCommandPanel } from "./AOSCommandPanel";
import { AutonomousBookFactory } from "./AutonomousBookFactory";
import { BennieArtStudio, type GeneratedArtItem } from "./BennieArtStudio";
import { OrderEnginePanel } from "./OrderEnginePanel";
import {
  checkSupabaseConnection,
  fetchLiveBooks,
  getStoredOwnerSession,
  getSupabaseConfigStatus,
  saveLiveBookStatus,
  saveLiveBookStatusesBatch,
  signInSupabaseOwner,
  signOutSupabaseOwner,
  upsertLiveApproval,
  type SupabaseOwnerSession,
} from "../lib/supabase";

type StudioTab = "books" | "factory" | "art" | "format" | "agents" | "approvals" | "aoe" | "aos";

const STORAGE_KEY_BOOKS = "bennie-master-studio-book-status-v1";
const STORAGE_KEY_QUEUE = "bennie-master-studio-queue-v1";
let sessionEnhancedBookDrafts: {
  ownerToken: string;
  drafts: Record<number, AutonomousBookPackage>;
} | null = null;
let sessionGeneratedArtGallery: {
  ownerToken: string;
  items: GeneratedArtItem[];
} | null = null;

function mergeQueueWithDefaults(saved: OwnerApprovalTask[]): OwnerApprovalTask[] {
  const byId = new Map(saved.map((item) => [item.id, item]));
  return INITIAL_OWNER_APPROVAL_QUEUE.map((def) => {
    const existing = byId.get(def.id);
    if (!existing) return def;
    return {
      ...def,
      status: existing.status,
      selectedOption: existing.selectedOption ?? def.selectedOption,
    };
  });
}

const TIER_STYLES: Record<ApprovalTier, { badge: string; border: string; bg: string }> = {
  GREEN: {
    badge: "bg-emerald-600 text-white",
    border: "border-emerald-200",
    bg: "bg-emerald-50/70",
  },
  YELLOW: {
    badge: "bg-amber-500 text-white",
    border: "border-amber-200",
    bg: "bg-amber-50/70",
  },
  RED: {
    badge: "bg-rose-600 text-white",
    border: "border-rose-200",
    bg: "bg-rose-50/70",
  },
};

const BOOK_STATUS_STYLES: Record<BookApprovalStatus, string> = {
  approved: "bg-emerald-100 text-emerald-800",
  proposed: "bg-amber-100 text-amber-900",
  "in-production": "bg-blue-100 text-blue-800",
  "needs-revision": "bg-rose-100 text-rose-800",
};

export function MasterStudio() {
  const [tab, setTab] = useState<StudioTab>("books");
  const [selectedVolume, setSelectedVolume] = useState<number | "all">(1);
  const [statusFilter, setStatusFilter] = useState<BookApprovalStatus | "all">("all");
  const [search, setSearch] = useState("");

  // Browser-autosaved overrides for book approval status
  const [bookStatusOverrides, setBookStatusOverrides] = useState<
    Record<number, BookApprovalStatus>
  >(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_BOOKS);
      return saved ? (JSON.parse(saved) as Record<number, BookApprovalStatus>) : {};
    } catch {
      return {};
    }
  });

  // Browser-autosaved owner approval queue
  const [approvalQueue, setApprovalQueue] = useState<OwnerApprovalTask[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_QUEUE);
      return saved
        ? mergeQueueWithDefaults(JSON.parse(saved) as OwnerApprovalTask[])
        : INITIAL_OWNER_APPROVAL_QUEUE;
    } catch {
      return INITIAL_OWNER_APPROVAL_QUEUE;
    }
  });

  // Sync cross-tab localStorage changes so two open Studio tabs never clobber each other
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY_BOOKS) {
        try {
          setBookStatusOverrides(
            e.newValue ? (JSON.parse(e.newValue) as Record<number, BookApprovalStatus>) : {}
          );
        } catch {
          // ignore malformed storage value
        }
      } else if (e.key === STORAGE_KEY_QUEUE) {
        try {
          setApprovalQueue(
            e.newValue
              ? mergeQueueWithDefaults(JSON.parse(e.newValue) as OwnerApprovalTask[])
              : INITIAL_OWNER_APPROVAL_QUEUE
          );
        } catch {
          // ignore malformed storage value
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const storageAvailable = useRef(true);

  const readLatestBookOverrides = (): Record<number, BookApprovalStatus> => {
    if (!storageAvailable.current) return bookStatusOverrides;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_BOOKS);
      return saved ? (JSON.parse(saved) as Record<number, BookApprovalStatus>) : bookStatusOverrides;
    } catch {
      storageAvailable.current = false;
      return bookStatusOverrides;
    }
  };

  const readLatestQueue = (): OwnerApprovalTask[] => {
    if (!storageAvailable.current) return approvalQueue;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY_QUEUE);
      return saved
        ? mergeQueueWithDefaults(JSON.parse(saved) as OwnerApprovalTask[])
        : approvalQueue;
    } catch {
      storageAvailable.current = false;
      return approvalQueue;
    }
  };

  const persistBookOverrides = (next: Record<number, BookApprovalStatus>) => {
    setBookStatusOverrides(next);
    try {
      window.localStorage.setItem(STORAGE_KEY_BOOKS, JSON.stringify(next));
    } catch {
      storageAvailable.current = false;
    }
  };

  const persistQueue = (next: OwnerApprovalTask[]) => {
    setApprovalQueue(next);
    try {
      window.localStorage.setItem(STORAGE_KEY_QUEUE, JSON.stringify(next));
    } catch {
      storageAvailable.current = false;
    }
  };

  const mergedBooks = useMemo(
    () =>
      BOOK_REGISTRY_250.map((b) => ({
        ...b,
        status: bookStatusOverrides[b.bookNumber] ?? b.status,
      })),
    [bookStatusOverrides]
  );

  const approvedCount = useMemo(
    () => mergedBooks.filter((b) => b.status === "approved").length,
    [mergedBooks]
  );
  const pendingQueueCount = useMemo(
    () => approvalQueue.filter((q) => q.status === "pending").length,
    [approvalQueue]
  );

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mergedBooks.filter((b) => {
      if (selectedVolume !== "all" && b.volumeNumber !== selectedVolume) return false;
      if (statusFilter !== "all" && b.status !== statusFilter) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.theme.toLowerCase().includes(q) ||
        String(b.bookNumber).padStart(3, "0").includes(q)
      );
    });
  }, [mergedBooks, selectedVolume, statusFilter, search]);

  const setBookStatus = (bookNumber: number, status: BookApprovalStatus) => {
    const base = readLatestBookOverrides();
    persistBookOverrides({ ...base, [bookNumber]: status });
    if (ownerSession?.isOwnerRole) {
      void saveLiveBookStatus(ownerSession.accessToken, bookNumber, status).then((res) => {
        setSyncNotice(res.message);
      });
    }
  };

  const queueBookForOwnerApproval = (
    bookNumber: number,
    bookCode: string,
    title: string,
    qaSummary: string
  ) => {
    setBookStatus(bookNumber, "in-production");
    const taskId = `APR-${bookCode}`;
    const nextTask: OwnerApprovalTask = {
      id: taskId,
      title: `Approve 24-Page KDP Package: ${bookCode} — ${title}`,
      agentId: "bennie-master-ai",
      tier: "RED",
      category: "Book Production",
      summary: `Autonomous AI Book Factory generated a 24-page KDP interior & metadata kit (${qaSummary}). Review in AI Book Factory and approve before KDP upload.`,
      status: "pending",
      bookNumber,
    };
    const latestQueue = readLatestQueue();
    const exists = latestQueue.some((item) => item.id === taskId);
    const nextQueue = exists
      ? latestQueue.map((item) => (item.id === taskId ? nextTask : item))
      : [nextTask, ...latestQueue];
    persistQueue(nextQueue);
    if (ownerSession?.isOwnerRole) {
      void upsertLiveApproval(ownerSession.accessToken, {
        id: nextTask.id,
        title: nextTask.title,
        category: nextTask.category,
        tier: nextTask.tier,
        status: "pending-owner",
        selected_option: null,
        description: nextTask.summary,
      }).then((res) => {
        setSyncNotice(res.message);
      });
    }
  };

  const mapTaskStatusToDb = (
    status: OwnerApprovalTask["status"]
  ): "pending-owner" | "approved" | "changes-requested" => {
    if (status === "approved") return "approved";
    if (status === "revision-requested") return "changes-requested";
    return "pending-owner";
  };

  const updateTaskStatus = (taskId: string, status: OwnerApprovalTask["status"]) => {
    const visibleTask = approvalQueue.find((item) => item.id === taskId);
    const latestQueue = readLatestQueue();
    const nextQueue = latestQueue.map((item) =>
      item.id === taskId
        ? {
            ...item,
            status,
            ...(visibleTask?.selectedOption !== undefined
              ? { selectedOption: visibleTask.selectedOption }
              : {}),
          }
        : item
    );
    persistQueue(nextQueue);

    const updatedItem = nextQueue.find((item) => item.id === taskId);
    if (ownerSession?.isOwnerRole && updatedItem) {
      void upsertLiveApproval(ownerSession.accessToken, {
        id: updatedItem.id,
        title: updatedItem.title,
        category: updatedItem.category,
        tier: updatedItem.tier,
        status: mapTaskStatusToDb(updatedItem.status),
        selected_option: updatedItem.selectedOption ?? null,
        description: updatedItem.summary,
      }).then((res) => {
        setSyncNotice(res.message);
      });
    }

    // Sync batch title approval task APR-002 (Books 011–100) while preserving in-production books
    if (taskId === "APR-002" && (status === "approved" || status === "revision-requested")) {
      const baseBooks = readLatestBookOverrides();
      const targetBookStatus: BookApprovalStatus =
        status === "approved" ? "approved" : "needs-revision";
      const updatedBooks = { ...baseBooks };
      const changedBookNumbers: number[] = [];
      for (let num = 11; num <= 100; num++) {
        const current = updatedBooks[num] ?? "proposed";
        if (current !== "in-production") {
          updatedBooks[num] = targetBookStatus;
          changedBookNumbers.push(num);
        }
      }
      persistBookOverrides(updatedBooks);
      if (ownerSession?.isOwnerRole && changedBookNumbers.length > 0) {
        void saveLiveBookStatusesBatch(
          ownerSession.accessToken,
          changedBookNumbers,
          targetBookStatus
        ).then(async (res) => {
          setSyncNotice(res.message);
          if (res.ok) {
            const liveRows = await fetchLiveBooks();
            if (liveRows && liveRows.length > 0) {
              const liveMap: Record<number, BookApprovalStatus> = {};
              for (const row of liveRows) {
                liveMap[row.book_number] = row.status;
              }
              persistBookOverrides({ ...readLatestBookOverrides(), ...liveMap });
            }
          }
        });
      }
    }
  };

  const updateTaskOption = (taskId: string, selectedOption: string) => {
    const latestQueue = readLatestQueue();
    const nextQueue = latestQueue.map((item) =>
      item.id === taskId
        ? {
            ...item,
            selectedOption,
            status: item.selectedOption !== selectedOption ? "pending" : item.status,
          }
        : item
    );
    persistQueue(nextQueue);
  };

  const resetStudioData = () => {
    persistBookOverrides({});
    persistQueue(INITIAL_OWNER_APPROVAL_QUEUE);
  };

  const exportStudioJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      ecosystem: ECOSYSTEM_META,
      approvedBookCount: approvedCount,
      bookRegistry: mergedBooks,
      approvalQueue,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bennie-master-studio-snapshot.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const agentNameById = useMemo(
    () => Object.fromEntries(BENNIE_BUILDER_AI_AGENTS.map((a) => [a.id, a.name])),
    []
  );

  const [dbStatus, setDbStatus] = useState<{ ok: boolean; message: string }>(() => ({
    ok: false,
    message: getSupabaseConfigStatus().configured
      ? "Checking Supabase connection..."
      : "Local browser autosave active (Supabase env keys not yet configured).",
  }));
  const [ownerSession, setOwnerSession] = useState<SupabaseOwnerSession | null>(() =>
    getStoredOwnerSession()
  );
  const [enhancedBookDrafts, setEnhancedBookDrafts] = useState<
    Record<number, AutonomousBookPackage>
  >(() => {
    const activeSession = getStoredOwnerSession();
    if (
      activeSession?.isOwnerRole &&
      sessionEnhancedBookDrafts &&
      sessionEnhancedBookDrafts.ownerToken === activeSession.accessToken
    ) {
      return { ...sessionEnhancedBookDrafts.drafts };
    }
    sessionEnhancedBookDrafts = null;
    return {};
  });
  const [artGallery, setArtGallery] = useState<GeneratedArtItem[]>(() => {
    const activeSession = getStoredOwnerSession();
    if (
      activeSession?.isOwnerRole &&
      sessionGeneratedArtGallery &&
      sessionGeneratedArtGallery.ownerToken === activeSession.accessToken
    ) {
      return [...sessionGeneratedArtGallery.items];
    }
    sessionGeneratedArtGallery = null;
    return [];
  });
  const [showOwnerLogin, setShowOwnerLogin] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (getSupabaseConfigStatus().configured) {
      checkSupabaseConnection().then(async (res) => {
        if (!active) return;
        setDbStatus(res);
        if (res.ok) {
          const liveRows = await fetchLiveBooks();
          if (active && liveRows && liveRows.length > 0) {
            const liveMap: Record<number, BookApprovalStatus> = {};
            for (const row of liveRows) {
              liveMap[row.book_number] = row.status;
            }
            const merged = { ...readLatestBookOverrides(), ...liveMap };
            persistBookOverrides(merged);
          }
        }
      });
    }
    return () => {
      active = false;
    };
  }, []);

  const handleOwnerLogin = async (e: FormEvent) => {
    e.preventDefault();
    setAuthLoading(true);
    const res = await signInSupabaseOwner(loginEmail, loginPassword);
    setAuthLoading(false);
    setSyncNotice(res.message);
    if (res.ok && res.session) {
      setOwnerSession(res.session);
      setLoginPassword("");
      setShowOwnerLogin(false);
    }
  };

  const handleOwnerSignOut = () => {
    signOutSupabaseOwner();
    setOwnerSession(null);
    sessionEnhancedBookDrafts = null;
    setEnhancedBookDrafts({});
    sessionGeneratedArtGallery = null;
    setArtGallery([]);
    setSyncNotice(
      "Signed out of Supabase Owner session and cleared in-memory AI drafts and generated art."
    );
  };

  return (
    <div className="space-y-6">
      {/* Owner Command Center Header */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-gradient-to-br from-[#fffdf8] via-[#f8f5ff] to-[#eff6ff] p-6 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-extrabold text-white">
                <Crown className="h-3.5 w-3.5" />
                {ECOSYSTEM_META.architectureId} · {ECOSYSTEM_META.parentCompany} →{" "}
                {ECOSYSTEM_META.mediaCompany}
              </div>
              <span
                title={dbStatus.message}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                  dbStatus.ok
                    ? "bg-emerald-100 text-emerald-900"
                    : "bg-amber-100 text-amber-900"
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    dbStatus.ok ? "bg-emerald-500" : "bg-amber-500"
                  }`}
                />
                {dbStatus.ok ? "Supabase Live" : "Local Autosave · Supabase Ready"}
              </span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold text-[#2b241d] sm:text-3xl">
              Bennie Master Studio
            </h1>
            <p className="mt-1 text-sm text-[#574a3c]">
              Owner Command Center for the 250-Book Publishing Empire (10 Volumes), 24-Page Book
              Production Format, 7 Bennie Builder AI Agents, and GREEN / YELLOW / RED Approval
              Center. Changes autosave locally in your browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {dbStatus.ok && (
              ownerSession ? (
                <button
                  onClick={handleOwnerSignOut}
                  className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-emerald-900 transition hover:bg-emerald-100"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {ownerSession.isOwnerRole ? "Owner Live Sync On" : "Signed In (Read-Only)"} · Sign Out
                </button>
              ) : (
                <button
                  onClick={() => setShowOwnerLogin((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-indigo-300 bg-indigo-50 px-3.5 py-2 text-xs font-extrabold text-indigo-900 transition hover:bg-indigo-100"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Owner Supabase Sign-In
                </button>
              )
            )}
            <button
              onClick={exportStudioJson}
              className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-2xs transition hover:bg-blue-700"
            >
              <Download className="h-3.5 w-3.5" />
              Export Studio JSON
            </button>
            <button
              onClick={resetStudioData}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfd2bc] bg-white px-3.5 py-2 text-xs font-bold text-[#574a3c] transition hover:bg-[#f3eadb]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Local Overrides
            </button>
          </div>
        </div>

        {showOwnerLogin && !ownerSession && (
          <form
            onSubmit={handleOwnerLogin}
            className="mt-4 flex flex-wrap items-center gap-2 rounded-2xl border border-indigo-200 bg-white/90 p-3"
          >
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Owner Supabase email..."
              className="min-w-[200px] flex-1 rounded-xl border border-[#dfd2bc] px-3 py-2 text-xs font-semibold text-[#2b241d] focus:border-indigo-500 focus:outline-none"
            />
            <input
              type="password"
              required
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              placeholder="Password..."
              className="min-w-[160px] flex-1 rounded-xl border border-[#dfd2bc] px-3 py-2 text-xs font-semibold text-[#2b241d] focus:border-indigo-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={authLoading}
              className="rounded-full bg-indigo-600 px-4 py-2 text-xs font-extrabold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {authLoading ? "Signing in..." : "Enable Live DB Writes"}
            </button>
          </form>
        )}

        {syncNotice && (
          <div className="mt-3 rounded-2xl border border-emerald-200 bg-emerald-50/90 px-3.5 py-2 text-xs font-bold text-emerald-900">
            {syncNotice}
          </div>
        )}

        {/* Summary KPI Strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl border border-[#e8dcc8] bg-white p-3.5">
            <div className="font-display text-2xl font-bold text-[#2b241d]">
              {ECOSYSTEM_META.plannedBooks}
            </div>
            <div className="text-xs font-extrabold text-indigo-700">
              Planned Storybooks ({ECOSYSTEM_META.plannedVolumes} Volumes)
            </div>
            <div className="text-[11px] text-[#7c6b58]">
              {approvedCount} Approved · {ECOSYSTEM_META.plannedInteriorPages.toLocaleString()} pages
            </div>
          </div>
          <div className="rounded-2xl border border-[#e8dcc8] bg-white p-3.5">
            <div className="font-display text-2xl font-bold text-[#2b241d]">
              {ECOSYSTEM_META.plannedTotalStories.toLocaleString()}
            </div>
            <div className="text-xs font-extrabold text-blue-700">
              Main &amp; Short Stories
            </div>
            <div className="text-[11px] text-[#7c6b58]">
              1 main + 3 short stories per book
            </div>
          </div>
          <div className="rounded-2xl border border-[#e8dcc8] bg-white p-3.5">
            <div className="font-display text-2xl font-bold text-[#2b241d]">
              {BENNIE_BUILDER_AI_AGENTS.length}
            </div>
            <div className="text-xs font-extrabold text-purple-700">
              Bennie Builder AI Agents
            </div>
            <div className="text-[11px] text-[#7c6b58]">
              Supervised GREEN / YELLOW / RED gates
            </div>
          </div>
          <div className="rounded-2xl border border-[#e8dcc8] bg-white p-3.5">
            <div className="font-display text-2xl font-bold text-[#2b241d]">
              {pendingQueueCount}
            </div>
            <div className="text-xs font-extrabold text-amber-700">
              Pending Owner Approvals
            </div>
            <div className="text-[11px] text-[#7c6b58]">
              YouTube: {ECOSYSTEM_META.youtubeBrand}
            </div>
          </div>
        </div>

        {/* Sub-navigation */}
        <div className="mt-5 flex flex-wrap gap-2">
          {[
            { id: "books" as const, label: "250-Book Registry (10 Volumes)", icon: BookMarked },
            { id: "factory" as const, label: "AI Book Factory (24p KDP)", icon: Cpu },
            { id: "art" as const, label: "Bennie Art Generator", icon: Palette },
            { id: "format" as const, label: "24-Page Book Format", icon: FileText },
            { id: "agents" as const, label: "7 AI Agents", icon: Bot },
            {
              id: "approvals" as const,
              label: `Approval Center (${pendingQueueCount} Pending)`,
              icon: ShieldCheck,
            },
            {
              id: "aoe" as const,
              label: "Order Engine (AOE)",
              icon: ShoppingBag,
            },
            {
              id: "aos" as const,
              label: "Executive Command (AOS)",
              icon: Cpu,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-bold transition ${
                  active
                    ? "bg-[#2b241d] text-white"
                    : "bg-[#f3eadb] text-[#574a3c] hover:bg-[#e8dcc8]"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 250-BOOK REGISTRY */}
      {tab === "books" && (
        <div className="space-y-4">
          {/* 10 Volume Selector Cards */}
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
            {BOOK_VOLUMES.map((vol) => {
              const active = selectedVolume === vol.volumeNumber;
              return (
                <button
                  key={vol.volumeNumber}
                  onClick={() => setSelectedVolume(active ? "all" : vol.volumeNumber)}
                  className={`rounded-2xl border p-3 text-left transition ${
                    active
                      ? "border-blue-600 bg-blue-50/80 ring-2 ring-blue-200"
                      : "border-[#e8dcc8] bg-[#fffdf8] hover:border-blue-300"
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-extrabold">
                    <span className="text-blue-700">Vol {vol.volumeNumber}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] ${
                        vol.verified
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {vol.verified ? "Verified" : "Consolidate"}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[#2b241d]">{vol.theme}</div>
                  <div className="mt-0.5 text-[11px] text-[#7c6b58]">Books {vol.bookRange}</div>
                </button>
              );
            })}
          </div>

          {/* Search & Status Filters */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[220px] flex-1 sm:max-w-sm">
              <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#8c7b68]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search book # (e.g. 001), title, or volume theme..."
                className="w-full rounded-full border border-[#dfd2bc] bg-white py-2 pr-4 pl-9 text-sm focus:border-blue-500 focus:outline-none"
              />
            </div>

            <button
              onClick={() => setSelectedVolume("all")}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                selectedVolume === "all"
                  ? "bg-blue-600 text-white"
                  : "border border-[#e3d4bc] bg-[#fffdf8] text-[#574a3c] hover:bg-[#f3eadb]"
              }`}
            >
              All 250 Books
            </button>

            {(["all", "approved", "proposed", "in-production", "needs-revision"] as const).map(
              (st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize transition ${
                    statusFilter === st
                      ? "bg-[#2b241d] text-white"
                      : "border border-[#e3d4bc] bg-[#fffdf8] text-[#574a3c] hover:bg-[#f3eadb]"
                  }`}
                >
                  {st.replace("-", " ")}
                </button>
              )
            )}
          </div>

          {/* Book List */}
          <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] overflow-hidden shadow-2xs">
            <div className="border-b border-[#efe5d5] bg-[#faf4e8] px-5 py-3 text-xs font-extrabold text-[#574a3c] flex items-center justify-between">
              <span>
                Showing {filteredBooks.length} of {BOOK_REGISTRY_250.length} Books
                {selectedVolume !== "all" ? ` · Volume ${selectedVolume}` : ""}
              </span>
              <span>Owner Title-Approval Center</span>
            </div>
            <div className="divide-y divide-[#f1e8d9] max-h-[540px] overflow-y-auto">
              {filteredBooks.map((book) => (
                <div
                  key={book.bookNumber}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 hover:bg-[#fdf9f2]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-extrabold text-blue-700">
                        BOOK {String(book.bookNumber).padStart(3, "0")}
                      </span>
                      <span className="rounded-full bg-[#f3eadb] px-2 py-0.5 text-[11px] font-bold text-[#5c5042]">
                        Vol {book.volumeNumber}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold capitalize ${BOOK_STATUS_STYLES[book.status]}`}
                      >
                        {book.status.replace("-", " ")}
                      </span>
                    </div>
                    <div className="mt-1 font-display text-base font-bold text-[#2b241d]">
                      {book.title}
                    </div>
                    {book.revisionNote && (
                      <div className="mt-1.5 inline-flex items-start gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 py-1.5 text-xs text-amber-950">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0 mt-0.5 text-amber-600" />
                        <span>{book.revisionNote}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      onClick={() => setBookStatus(book.bookNumber, "approved")}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        book.status === "approved"
                          ? "bg-emerald-600 text-white"
                          : "border border-emerald-200 bg-emerald-50 text-emerald-800 hover:bg-emerald-100"
                      }`}
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => setBookStatus(book.bookNumber, "in-production")}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        book.status === "in-production"
                          ? "bg-blue-600 text-white"
                          : "border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100"
                      }`}
                    >
                      In Production
                    </button>
                    <button
                      onClick={() => setBookStatus(book.bookNumber, "needs-revision")}
                      className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                        book.status === "needs-revision"
                          ? "bg-rose-600 text-white"
                          : "border border-rose-200 bg-rose-50 text-rose-800 hover:bg-rose-100"
                      }`}
                    >
                      Revise
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 1B: AUTONOMOUS AI BOOK FACTORY */}
      {tab === "factory" && (
        <AutonomousBookFactory
          ownerAccessToken={ownerSession?.accessToken}
          savedDrafts={enhancedBookDrafts}
          onSaveDraft={(draftPkg) =>
            setEnhancedBookDrafts((prev) => {
              const next = { ...prev, [draftPkg.bookNumber]: draftPkg };
              if (ownerSession?.isOwnerRole) {
                sessionEnhancedBookDrafts = {
                  ownerToken: ownerSession.accessToken,
                  drafts: next,
                };
              }
              return next;
            })
          }
          onClearDraft={(bookNum) =>
            setEnhancedBookDrafts((prev) => {
              const next = { ...prev };
              delete next[bookNum];
              if (ownerSession?.isOwnerRole) {
                sessionEnhancedBookDrafts = {
                  ownerToken: ownerSession.accessToken,
                  drafts: next,
                };
              }
              return next;
            })
          }
          onSubmitBookForProduction={queueBookForOwnerApproval}
        />
      )}

      {/* TAB 1C: BENNIE ART GENERATOR STUDIO */}
      {tab === "art" && (
        <BennieArtStudio
          ownerAccessToken={ownerSession?.accessToken}
          gallery={artGallery}
          onAddArt={(item) =>
            setArtGallery((prev) => {
              const next = [item, ...prev];
              if (ownerSession?.isOwnerRole) {
                sessionGeneratedArtGallery = {
                  ownerToken: ownerSession.accessToken,
                  items: next,
                };
              }
              return next;
            })
          }
        />
      )}

      {/* TAB 2: 24-PAGE BOOK FORMAT */}
      {tab === "format" && (
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-5">
          <div>
            <h2 className="font-display text-xl font-bold text-[#2b241d]">
              Standard 24-Page Storybook Layout (Proposed)
            </h2>
            <p className="mt-1 text-sm text-[#574a3c]">
              Every storybook pairs one main story, three 3-page short stories, two interactive Paws
              Pages, and five Whiskerly Woods Atlas pages with full-color watercolor artwork and text
              over artwork. Note: The 6-page main story allocation is a proposal awaiting final
              owner confirmation across all 250 books.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {STANDARD_BOOK_FORMAT_24P.map((slot) => (
              <div
                key={slot.pages}
                className="flex items-start justify-between gap-3 rounded-2xl border border-[#ebe0ce] bg-white p-4"
              >
                <div>
                  <div className="text-xs font-extrabold text-blue-700">Pages {slot.pages}</div>
                  <div className="mt-0.5 font-display text-base font-bold text-[#2b241d]">
                    {slot.section}
                  </div>
                  <p className="mt-1 text-xs text-[#6b5d4d]">{slot.description}</p>
                </div>
                <span className="shrink-0 rounded-full bg-[#f3eadb] px-3 py-1 text-xs font-extrabold text-[#2b241d]">
                  {slot.pageCount}p
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-blue-50 px-4 py-3 text-sm font-bold text-blue-950">
            <span>Total Interior Pages per Book</span>
            <span className="font-display text-xl">
              {STANDARD_BOOK_FORMAT_24P.reduce((sum, s) => sum + s.pageCount, 0)} Pages
            </span>
          </div>

          {/* KDP Print Dimension Compatibility Check */}
          <div className="rounded-2xl border-2 border-amber-200 bg-amber-50/60 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-600" />
              <h3 className="font-display text-lg font-bold text-amber-950">
                Amazon KDP Print Dimension Compatibility Check
              </h3>
            </div>
            <p className="text-xs text-amber-900">
              KDP caps custom paperback width at <strong>8.5 inches</strong> and requires{" "}
              <strong>Premium Color</strong> for 24-page books (Standard Color requires 72+ pages).
              Resolve the landscape trim-size decision (<code>APR-007</code>) before formatting all
              250 books.
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {KDP_PRINT_COMPATIBILITY_SPECS.map((item) => (
                <div
                  key={item.spec}
                  className="rounded-xl border border-amber-200 bg-white p-3 text-xs"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-[#2b241d]">{item.spec}</span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                        item.kdpStatus === "compatible"
                          ? "bg-emerald-100 text-emerald-800"
                          : item.kdpStatus === "requires-premium-color"
                            ? "bg-amber-100 text-amber-900"
                            : "bg-rose-100 text-rose-800"
                      }`}
                    >
                      {item.kdpStatus === "compatible"
                        ? "KDP Compatible"
                        : item.kdpStatus === "requires-premium-color"
                          ? "Premium Color Only"
                          : "Exceeds 8.5\" KDP Max"}
                    </span>
                  </div>
                  <p className="mt-1 text-[#574a3c]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: 7 BENNIE BUILDER AI AGENTS */}
      {tab === "agents" && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {BENNIE_BUILDER_AI_AGENTS.map((agent) => {
            const tierStyle = TIER_STYLES[agent.defaultTier];
            return (
              <div
                key={agent.id}
                className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${tierStyle.badge}`}>
                      Default: {agent.defaultTier}
                    </span>
                    <span className="rounded-full bg-[#f3eadb] px-2.5 py-0.5 text-[11px] font-bold text-[#5c5042]">
                      {agent.status === "active-foundation"
                        ? "Foundation Active"
                        : "Live AI Planned"}
                    </span>
                  </div>
                  <h2 className="mt-3 font-display text-xl font-bold text-[#2b241d]">
                    {agent.name}
                  </h2>
                  <div className="text-xs font-bold text-blue-700">{agent.responsibility}</div>
                  <p className="mt-2 text-sm text-[#4f4337]">{agent.focusArea}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: GREEN / YELLOW / RED APPROVAL CENTER */}
      {tab === "approvals" && (
        <div className="space-y-6">
          {/* Governance Tiers */}
          <div className="grid gap-4 md:grid-cols-3">
            {AI_APPROVAL_TIERS.map((rule) => {
              const style = TIER_STYLES[rule.tier];
              return (
                <div
                  key={rule.tier}
                  className={`rounded-3xl border-2 p-5 ${style.border} ${style.bg}`}
                >
                  <span className={`inline-block rounded-full px-3 py-1 text-xs font-extrabold ${style.badge}`}>
                    {rule.tier} · {rule.label}
                  </span>
                  <div className="mt-2.5 text-xs font-extrabold text-[#2b241d]">
                    {rule.authority}
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4f4337]">
                    {rule.description}
                  </p>
                  <ul className="mt-3 space-y-1 text-xs text-[#4f4337]">
                    {rule.examples.map((ex) => (
                      <li key={ex}>• {ex}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          {/* Interactive Owner Approval Queue */}
          <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 shadow-2xs space-y-3">
            <h2 className="font-display text-xl font-bold text-[#2b241d]">
              Owner Approval Queue
            </h2>
            <div className="space-y-3">
              {approvalQueue.map((task) => {
                const style = TIER_STYLES[task.tier];
                return (
                  <div
                    key={task.id}
                    className="flex flex-wrap items-start justify-between gap-4 rounded-2xl border border-[#ebe0ce] bg-white p-4"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${style.badge}`}>
                          {task.tier}
                        </span>
                        <span className="font-mono text-xs font-bold text-[#7c6b58]">{task.id}</span>
                        <span className="rounded-full bg-[#f3eadb] px-2.5 py-0.5 text-[11px] font-bold text-[#5c5042]">
                          {task.category}
                        </span>
                        <span className="text-xs font-semibold text-blue-700">
                          Agent: {agentNameById[task.agentId] ?? task.agentId}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-bold text-[#2b241d]">
                        {task.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#574a3c]">{task.summary}</p>
                      {task.options && task.options.length > 0 && (
                        <label className="mt-2.5 block max-w-md">
                          <span className="text-[11px] font-extrabold text-[#574a3c]">
                            Recorded Production Choice:
                          </span>
                          <select
                            value={task.selectedOption ?? task.options[0]}
                            onChange={(e) => updateTaskOption(task.id, e.target.value)}
                            className="mt-1 w-full rounded-xl border border-[#dfd2bc] bg-[#faf5eb] px-3 py-1.5 text-xs font-bold text-[#2b241d]"
                          >
                            {task.options.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </label>
                      )}
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-extrabold capitalize ${
                          task.status === "approved"
                            ? "bg-emerald-100 text-emerald-800"
                            : task.status === "revision-requested"
                              ? "bg-rose-100 text-rose-800"
                              : "bg-amber-100 text-amber-900"
                        }`}
                      >
                        {task.status === "approved" && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {task.status.replace("-", " ")}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => updateTaskStatus(task.id, "approved")}
                          className="rounded-full bg-emerald-600 px-3 py-1 text-xs font-bold text-white hover:bg-emerald-700"
                        >
                          Approve
                        </button>
                        <button
                          onClick={() => updateTaskStatus(task.id, "revision-requested")}
                          className="rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-bold text-rose-800 hover:bg-rose-100"
                        >
                          Request Revision
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {/* TAB 5: BENNIE AUTONOMOUS ORDER ENGINE (BENNIE-AOE-001) */}
      {tab === "aoe" && (
        <OrderEnginePanel
          approvedBooks={mergedBooks.filter((b) => b.status === "approved")}
        />
      )}

      {/* TAB 6: BENNIE EXECUTIVE COMMAND CENTER (BENNIE-AOS-001) */}
      {tab === "aos" && <AOSCommandPanel />}
    </div>
  );
}
