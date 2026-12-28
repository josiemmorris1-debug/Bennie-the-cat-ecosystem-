import { useState, type FormEvent, type ReactNode } from "react";
import { Crown, Lock, ShieldCheck } from "lucide-react";

interface GrownUpsGateProps {
  children: ReactNode;
}

const SESSION_KEY = "bennie-grownups-unlocked-v1";

export function GrownUpsGate({ children }: GrownUpsGateProps) {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return window.sessionStorage.getItem(SESSION_KEY) === "true";
    } catch {
      return false;
    }
  });
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(false);

  if (unlocked) {
    return <>{children}</>;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (answer.trim() === "11") {
      try {
        window.sessionStorage.setItem(SESSION_KEY, "true");
      } catch {
        // ignore storage errors
      }
      setUnlocked(true);
      setError(false);
    } else {
      setError(true);
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-[2rem] border-2 border-[#e2c99e] bg-gradient-to-br from-[#fff9ec] via-[#ffffff] to-[#eef5fb] p-8 text-center shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#eaf6fd] text-[#236a99]">
        <Lock className="h-7 w-7" />
      </div>
      <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[#fff2d6] px-3 py-1 text-xs font-extrabold text-[#8c4b23]">
        <Crown className="h-3.5 w-3.5" />
        GROWN-UPS &amp; FOUNDER CORNER
      </div>
      <h1 className="mt-2 font-display text-2xl font-bold text-[#3d2817] sm:text-3xl">
        Entering Bennie Master Studio
      </h1>
      <p className="mt-2 text-sm text-[#5c3d24]">
        This parent &amp; founder gate keeps young readers safely inside the storybook playground.
        Solve this quick grown-up check to open Master Studio:
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div className="rounded-2xl border border-[#e3cba0] bg-[#fbf2dc] px-4 py-3 font-display text-xl font-bold text-[#3d2817]">
          What is 4 + 7?
        </div>
        <input
          type="text"
          inputMode="numeric"
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);
            setError(false);
          }}
          placeholder="Type the answer..."
          className="w-full rounded-2xl border-2 border-[#d9c096] bg-white px-4 py-3 text-center text-lg font-extrabold text-[#3d2817] focus:border-[#3f9cd8] focus:outline-none"
        />
        {error && (
          <p className="text-xs font-extrabold text-rose-700">
            Not quite — please ask a grown-up to help unlock Master Studio.
          </p>
        )}
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-b from-[#49a7e0] to-[#2e85be] px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:brightness-105"
        >
          <ShieldCheck className="h-4 w-4" />
          Unlock Bennie Master Studio
        </button>
      </form>
    </div>
  );
}
