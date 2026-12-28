import { useMemo, useState } from "react";
import {
  AI_OPERATING_RULES_10,
  AOS_AI_WORKFORCE_30,
  AOS_DEPARTMENTS_10,
  AOS_META,
  AOS_PROGRAM_ROADMAP_12,
  BIBLE_DIVISIONS,
  BOOK_PRODUCTION_PIPELINE_14,
  type AosDepartment,
} from "@bennie/canon";
import {
  BookOpen,
  Bot,
  CheckCircle2,
  Cpu,
  Layers,
  Lock,
  Search,
  ShieldCheck,
  Workflow,
} from "lucide-react";

const ALL_DEPARTMENTS: Array<AosDepartment | "All"> = [
  "All",
  "Management",
  "Publishing",
  "Illustration",
  "Education",
  "Website & App",
  "Sales",
  "Customer Service",
  "Marketing",
  "Fulfillment",
  "Finance",
  "Security & Compliance",
];

export function AOSCommandPanel() {
  const [selectedDept, setSelectedDept] = useState<AosDepartment | "All">("All");
  const [agentSearch, setAgentSearch] = useState("");

  const filteredAgents = useMemo(() => {
    const q = agentSearch.trim().toLowerCase();
    return AOS_AI_WORKFORCE_30.filter((a) => {
      if (selectedDept !== "All" && a.department !== selectedDept) return false;
      if (!q) return true;
      return (
        a.name.toLowerCase().includes(q) ||
        a.responsibility.toLowerCase().includes(q) ||
        a.department.toLowerCase().includes(q)
      );
    });
  }, [selectedDept, agentSearch]);

  return (
    <div className="space-y-6">
      {/* Executive Command Center Header */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-gradient-to-br from-[#fffdf8] via-[#f5f8ff] to-[#f4fff8] p-6 shadow-2xs space-y-5">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-extrabold text-white">
            <Cpu className="h-3.5 w-3.5" />
            {AOS_META.standardId} · {AOS_META.name}
          </div>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#2b241d]">
            Bennie Executive Command Center
          </h2>
          <p className="mt-1 text-xs text-[#574a3c] max-w-3xl">
            {AOS_META.executiveAuthority} → <strong>{AOS_META.centralCoordinator}</strong> →{" "}
            <strong>The Bennie the Cat Bible</strong> (12 protected divisions governing all 30
            logical AI roles). {AOS_META.bibleRule}
          </p>
        </div>

        {/* Executive KPI Strip */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "AI Workforce Roles", value: String(AOS_META.workforceConfigured), sub: "Logical roles (not 30 paid tools)" },
            { label: "Book Collection Target", value: String(AOS_META.bookCollectionTarget), sub: "10 Volumes × 25 Books" },
            { label: "Operating Schedule", value: AOS_META.operatingSchedule, sub: "Event-triggered & scheduled" },
            { label: "Routine Owner Work", value: AOS_META.routineOwnerInvolvement, sub: "CEO retains high-impact authority" },
          ].map((kpi) => (
            <div key={kpi.label} className="rounded-2xl border border-[#ebe0ce] bg-white p-4">
              <div className="font-display text-2xl font-bold text-[#2b241d]">{kpi.value}</div>
              <div className="text-xs font-extrabold text-indigo-800">{kpi.label}</div>
              <div className="mt-0.5 text-[11px] text-[#7c6b58]">{kpi.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 12 Protected Bennie the Cat Bible Divisions */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-blue-600" />
          <h3 className="font-display text-xl font-bold text-[#2b241d]">
            1. The Bennie the Cat Bible (12 Protected Divisions)
          </h3>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {BIBLE_DIVISIONS.map((div) => (
            <div key={div.id} className="rounded-2xl border border-[#ebe0ce] bg-white p-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#2b241d]">{div.name}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    div.status === "active-canon"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-amber-100 text-amber-900"
                  }`}
                >
                  {div.status === "active-canon" ? "Active in Repo" : "Planned"}
                </span>
              </div>
              <p className="mt-1.5 text-[#574a3c]">{div.governs}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 30-Agent Specialized AI Workforce */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-indigo-600" />
              <h3 className="font-display text-xl font-bold text-[#2b241d]">
                2. 30-Agent Specialized AI Workforce
              </h3>
            </div>
            <p className="mt-1 text-xs text-[#6b5d4d]">{AOS_META.workforceNote}</p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8c7b67]" />
            <input
              type="text"
              value={agentSearch}
              onChange={(e) => setAgentSearch(e.target.value)}
              placeholder="Search 30 AI roles..."
              className="w-full rounded-full border border-[#dfd2bc] bg-white py-1.5 pl-8 pr-3 text-xs font-semibold text-[#2b241d]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {ALL_DEPARTMENTS.map((dept) => (
            <button
              key={dept}
              onClick={() => setSelectedDept(dept)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition ${
                selectedDept === dept
                  ? "bg-indigo-600 text-white"
                  : "border border-[#e3d4bc] bg-white text-[#574a3c] hover:bg-[#f3eadb]"
              }`}
            >
              {dept}
            </button>
          ))}
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredAgents.map((agent) => (
            <div key={agent.id} className="rounded-2xl border border-[#ebe0ce] bg-white p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-sm font-bold text-[#2b241d]">
                  #{agent.number} {agent.name}
                </span>
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-extrabold text-indigo-800">
                  {agent.department}
                </span>
              </div>
              <p className="mt-1 font-semibold text-[#4a3e31]">{agent.responsibility}</p>
              <div className="mt-2 flex flex-wrap gap-1">
                {agent.readsBibleDivisions.map((b) => (
                  <span
                    key={b}
                    className="rounded-full bg-[#faf4e8] px-2 py-0.5 text-[10px] font-bold text-[#6b5d4d]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 14-Step Controlled Book Production Pipeline */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <Workflow className="h-5 w-5 text-emerald-600" />
          <h3 className="font-display text-xl font-bold text-[#2b241d]">
            3. Controlled 14-Step Automated Book Production Pipeline
          </h3>
        </div>
        <p className="text-xs text-[#6b5d4d]">
          Every book follows the same Bible-verified pipeline. If any quality-control gate fails,
          the book automatically returns to the responsible agent for correction before release.
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {BOOK_PRODUCTION_PIPELINE_14.map((s) => (
            <div
              key={s.step}
              className={`rounded-2xl border p-3.5 text-xs ${
                s.qaGate
                  ? "border-amber-200 bg-amber-50/60"
                  : "border-[#ebe0ce] bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-extrabold text-blue-700">Step {s.step}</span>
                {s.qaGate && (
                  <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-extrabold text-amber-950">
                    QA Gate
                  </span>
                )}
              </div>
              <div className="mt-1 font-display text-sm font-bold text-[#2b241d]">{s.title}</div>
              <div className="mt-0.5 text-[11px] font-bold text-indigo-700">{s.ownerAgent}</div>
              <p className="mt-1 text-[#574a3c]">{s.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 10 Departments + 10 Non-Negotiable Operating Rules */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-blue-600" />
            <h3 className="font-display text-lg font-bold text-[#2b241d]">
              4. Automated Daily Business Departments (10)
            </h3>
          </div>
          <div className="space-y-2">
            {AOS_DEPARTMENTS_10.map((d) => (
              <div
                key={d.department}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#ebe0ce] bg-white px-3.5 py-2 text-xs"
              >
                <span className="font-extrabold text-[#2b241d]">{d.department}</span>
                <span className="text-right text-[#574a3c]">{d.responsibilities}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-3">
          <div className="flex items-center gap-2">
            <Lock className="h-5 w-5 text-rose-600" />
            <h3 className="font-display text-lg font-bold text-[#2b241d]">
              5. Non-Negotiable AI Operating Rules (10)
            </h3>
          </div>
          <ul className="space-y-2 text-xs text-[#4a3e31]">
            {AI_OPERATING_RULES_10.map((rule, i) => (
              <li
                key={rule}
                className="flex items-start gap-2 rounded-xl border border-[#ebe0ce] bg-white px-3.5 py-2"
              >
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>
                  <strong>{i + 1}.</strong> {rule}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* BENNIE-001 through BENNIE-012 Build Roadmap */}
      <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-2xs space-y-4">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-indigo-600" />
          <h3 className="font-display text-xl font-bold text-[#2b241d]">
            6. Build Roadmap (BENNIE-001 → BENNIE-012)
          </h3>
        </div>
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {AOS_PROGRAM_ROADMAP_12.map((p) => (
            <div
              key={p.code}
              className={`rounded-2xl border p-3.5 text-xs ${
                p.priority === "Priority 1"
                  ? "border-indigo-300 bg-indigo-50/70"
                  : "border-[#ebe0ce] bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-extrabold text-indigo-800">{p.code}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-extrabold ${
                    p.priority === "Priority 1"
                      ? "bg-indigo-600 text-white"
                      : p.foundationStatus === "in-repo-foundation"
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-[#f3eadb] text-[#5c5042]"
                  }`}
                >
                  {p.priority === "Priority 1"
                    ? "Priority 1"
                    : p.foundationStatus === "in-repo-foundation"
                      ? "Foundation Ready"
                      : "Planned"}
                </span>
              </div>
              <div className="mt-1.5 font-display text-sm font-bold text-[#2b241d]">{p.system}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
