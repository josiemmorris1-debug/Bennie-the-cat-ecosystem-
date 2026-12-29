import { useEffect, useState } from "react";
import { Navbar, type AppTab } from "./components/Navbar";
import { HomeHub } from "./components/HomeHub";
import { KidsPlayground, type PlaygroundTab } from "./components/KidsPlayground";
import { WorldAtlas } from "./components/WorldAtlas";
import { StoryReader } from "./components/StoryReader";
import { PhonicsGames } from "./components/PhonicsGames";
import { SingWithBennie } from "./components/SingWithBennie";
import { WorldBible } from "./components/WorldBible";
import { BookshopAndAuthor } from "./components/BookshopAndAuthor";
import { MasterStudio } from "./components/MasterStudio";
import { GrownUpsGate } from "./components/GrownUpsGate";
import { PrintablesStudio, type PrintableKind } from "./components/PrintablesStudio";
import { PurchaseSuccess } from "./components/PurchaseSuccess";
import { StorybookBanner } from "./components/StorybookBanner";

function readPurchaseSuccessFromUrl(): { active: boolean; sessionId: string | null } {
  if (typeof window === "undefined") return { active: false, sessionId: null };
  const params = new URLSearchParams(window.location.search);
  if (params.get("purchase") !== "success") {
    return { active: false, sessionId: null };
  }
  return { active: true, sessionId: params.get("session_id") };
}

export function App() {
  const initialPurchase = readPurchaseSuccessFromUrl();
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [purchaseSessionId, setPurchaseSessionId] = useState<string | null>(
    initialPurchase.sessionId
  );
  const [showPurchaseSuccess, setShowPurchaseSuccess] = useState<boolean>(
    initialPurchase.active
  );
  const [focusedStoryId, setFocusedStoryId] = useState<string | null>(null);
  const [focusedPrintableKind, setFocusedPrintableKind] = useState<PrintableKind>("story-map");
  const [playgroundSubTab, setPlaygroundSubTab] = useState<PlaygroundTab>("feelings");
  const [playgroundSubTabKey, setPlaygroundSubTabKey] = useState(0);

  useEffect(() => {
    const onPopState = () => {
      const next = readPurchaseSuccessFromUrl();
      setShowPurchaseSuccess(next.active);
      setPurchaseSessionId(next.sessionId);
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  const clearPurchaseQuery = () => {
    if (!showPurchaseSuccess) return;
    setShowPurchaseSuccess(false);
    setPurchaseSessionId(null);
    if (typeof window !== "undefined" && window.location.search.includes("purchase=success")) {
      const url = new URL(window.location.href);
      url.searchParams.delete("purchase");
      url.searchParams.delete("session_id");
      window.history.pushState({}, "", url.pathname + url.search + url.hash);
    }
  };

  const handleOpenPlayground = (subTab: PlaygroundTab = "feelings") => {
    clearPurchaseQuery();
    setPlaygroundSubTab(subTab);
    setPlaygroundSubTabKey((k) => k + 1);
    setActiveTab("play");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigate = (tab: AppTab, storyId?: string, printableKind?: PrintableKind) => {
    clearPurchaseQuery();
    if (storyId) setFocusedStoryId(storyId);
    if (tab === "printables") {
      setFocusedPrintableKind(printableKind ?? "story-map");
    }
    if (tab === "play") {
      handleOpenPlayground("feelings");
      return;
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col text-[#3d2817]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          clearPurchaseQuery();
          if (tab === "printables") {
            setFocusedPrintableKind("story-map");
          }
          if (tab === "play") {
            handleOpenPlayground("feelings");
            return;
          }
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onOpenStickers={() => handleOpenPlayground("stickers")}
      />

      <main
        className={
          activeTab === "home" && !showPurchaseSuccess
            ? "w-full flex-1"
            : "page-fade mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 lg:px-8"
        }
      >
        {showPurchaseSuccess ? (
          <PurchaseSuccess
            sessionId={purchaseSessionId}
            onReturnToShop={() => handleNavigate("shop")}
            onStartReading={() => handleNavigate("stories", "book-001-lost-toy")}
          />
        ) : (
          <>
        {activeTab === "home" && <HomeHub onNavigate={handleNavigate} />}

        {activeTab === "play" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-rainbow-mural.jpg"
              imageAlt="Bennie the Cat painting a cheerful watercolor rainbow"
              badge="Kids Interactive Playground"
              title="Play, Breathe & Paint With Bennie"
              subtitle="Check in with Bennie's Magical Blue Bow, practice gentle breathing, paint on the Watercolor Pad, match Bennie's 4 siblings, and collect stars!"
              tone="sky"
            />
            <KidsPlayground
              initialSubTab={playgroundSubTab}
              subTabRequestKey={playgroundSubTabKey}
            />
          </>
        )}

        {activeTab === "atlas" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-clouds-banner.jpg"
              imageAlt="Bennie the Cat floating above Whiskerly Woods on watercolor clouds"
              badge="Whiskerly Woods Geography"
              title="Interactive World Atlas"
              subtitle="Every trail, cottage, and landmark stays fixed in canon across all 250 Bennie the Cat storybooks."
              tone="sage"
            />
            <WorldAtlas
              initialStoryId={focusedStoryId}
              onOpenStory={(storyId) => handleNavigate("stories", storyId)}
            />
          </>
        )}

        {activeTab === "stories" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-surprise-party.jpg"
              imageAlt="Bennie and the Surprise Party watercolor scene"
              badge="Early-Reader Storytime"
              title="Read-Along Storybooks"
              subtitle="Read Book 001 (Bennie and the Lost Toy) with Josie's watercolor pages, tap glowing sight words, and explore Whiskerly Woods stories."
              tone="terracotta"
            />
            <StoryReader
              initialStoryId={focusedStoryId}
              onShowOnAtlas={(storyId) => handleNavigate("atlas", storyId)}
            />
          </>
        )}

        {activeTab === "phonics" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-garden-friends.jpg"
              imageAlt="Bennie and friends exploring the sunny garden"
              badge="Playful Literacy"
              title="Phonics & Word Builder"
              subtitle="Build Whiskerly Woods words tile-by-tile and tap the Sight-Word Sound Wall to hear each sound."
              tone="honey"
            />
            <PhonicsGames />
          </>
        )}

        {activeTab === "sing" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-campfire-party.jpg"
              imageAlt="Bennie the Cat at a whimsical lantern-lit campfire party with star cupcakes, puppets, bear, and friends"
              badge="LOC-016 Music House"
              title="Sing With Bennie"
              subtitle="Clap along, tap rhythm pads, and sing glowing early-reader melodies with Maestro Melody and Bennie."
              tone="sky"
            />
            <SingWithBennie />
          </>
        )}

        {activeTab === "bible" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-morning-joy.jpg"
              imageAlt="Bennie waking up with a sparkle and grin"
              badge="Protected Canon & Emotions"
              title="Master World Bible & Emotional Learning"
              subtitle="Bennie's protected identity, the Magical Blue Bow system, 25 emotional experiences, 37 characters, and 52 locations."
              tone="honey"
            />
            <WorldBible />
          </>
        )}

        {activeTab === "shop" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-lost-toy-cover.jpg"
              imageAlt="Bennie and the Lost Toy official watercolor cover"
              badge="Official Bennie Bookshop"
              title="Books, Personalized Editions & About Josie"
              subtitle="Explore Volume 1 (Books 001–010), read Book 001 right here, and meet creator Josie M. Morris."
              tone="terracotta"
            />
            <BookshopAndAuthor
              onReadBook001={() => handleNavigate("stories", "book-001-lost-toy")}
              onReadBook002={() => handleNavigate("stories", "book-002-surprise-party")}
              onOpenBookplate={() => handleNavigate("printables", undefined, "bookplate")}
              onOpenPlayground={() => handleOpenPlayground("feelings")}
            />
          </>
        )}

        {activeTab === "studio" && (
          <GrownUpsGate>
            <StorybookBanner
              imageSrc="/art/bennie-lost-toy-cover.jpg"
              imageAlt="Bennie and the Lost Toy cover by Josie M. Morris"
              badge="Founder & CEO Command Center"
              title="Bennie Master Studio"
              subtitle="250-Book Publishing Empire, Owner Approval Queue, Order Engine (KDP + Lulu Direct), and BENNIE-AOS-001."
              tone="sage"
            />
            <MasterStudio />
          </GrownUpsGate>
        )}

        {activeTab === "printables" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-rainbow-crayons.jpg"
              imageAlt="This Book Belongs To watercolor page with Bennie and crayons"
              badge="Home & Classroom Keepsakes"
              title="Printables & Coloring Studio"
              subtitle="Print back-of-book Story Geography maps, sight-word flashcards, and Young Reader Passports."
              tone="terracotta"
            />
            <PrintablesStudio initialKind={focusedPrintableKind} />
          </>
        )}
          </>
        )}
      </main>

      <footer className="no-print mt-12 border-t border-[#e2c99e] bg-[#fff9ec]/90">
        <div className="watercolor-rainbow-bar h-1 w-full" />
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-5 text-xs font-semibold text-[#6c4f37] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-[#3d2817]">
              Bennie the Cat Media Co.
            </span>
            <span>·</span>
            <span>Created by Josie M. Morris</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavigate("shop")}
              className="underline decoration-[#c85628]/50 underline-offset-2 hover:text-[#3d2817]"
            >
              Bookshop &amp; About Josie
            </button>
            <span>·</span>
            <button
              onClick={() => handleNavigate("studio")}
              className="underline decoration-[#2f5b4e]/50 underline-offset-2 hover:text-[#3d2817]"
            >
              Grown-Ups / Master Studio
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
