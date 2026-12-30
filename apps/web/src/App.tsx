import { useEffect, useState } from "react";
import { BookOpen, Compass, Heart, Library, Music, Printer, Sparkles } from "lucide-react";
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
import { CartDrawer } from "./components/CartDrawer";
import { LittlePawsClub } from "./components/LittlePawsClub";
import { AboutCreator } from "./components/AboutCreator";
import { StyleSwitcherBar, type SiteStyle } from "./components/StyleSwitcherBar";

const VALID_STYLES: SiteStyle[] = ["bluey", "pbskids", "petethecat", "drseuss", "storyline"];
const STYLE_STORAGE_KEY = "bennie-site-style-v1";

function readInitialSiteStyle(): SiteStyle {
  if (typeof window === "undefined") return "bluey";
  const fromUrl = new URLSearchParams(window.location.search).get("style") as SiteStyle | null;
  if (fromUrl && VALID_STYLES.includes(fromUrl)) return fromUrl;
  try {
    const saved = window.localStorage.getItem(STYLE_STORAGE_KEY) as SiteStyle | null;
    if (saved && VALID_STYLES.includes(saved)) return saved;
  } catch {
    // ignore storage errors
  }
  return "bluey";
}

function readInitialTabFromUrl(): AppTab {
  if (typeof window === "undefined") return "home";
  const tab = new URLSearchParams(window.location.search).get("tab");
  if (
    tab === "shop" ||
    tab === "club" ||
    tab === "atlas" ||
    tab === "stories" ||
    tab === "phonics" ||
    tab === "play" ||
    tab === "sing" ||
    tab === "printables" ||
    tab === "bible" ||
    tab === "about"
  ) {
    return tab;
  }
  return "home";
}

function readPurchaseSuccessFromUrl(): { active: boolean; sessionId: string | null } {
  if (typeof window === "undefined") return { active: false, sessionId: null };
  const params = new URLSearchParams(window.location.search);
  if (params.get("purchase") !== "success") {
    return { active: false, sessionId: null };
  }
  return { active: true, sessionId: params.get("session_id") };
}

interface SubNavBarProps {
  sectionLabel: string;
  activeTab: AppTab;
  items: Array<{ id: AppTab; label: string; icon: typeof BookOpen }>;
  onSelect: (tab: AppTab) => void;
}

function SectionSubNav({ sectionLabel, activeTab, items, onSelect }: SubNavBarProps) {
  return (
    <div
      aria-label={sectionLabel}
      className="no-print mb-5 flex flex-wrap items-center gap-2 border-b border-[#f0e2c6] pb-4"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition ${
              active
                ? "bg-[#2f96eb] text-white shadow-xs"
                : "bg-white text-[#5c3d24] ring-1 ring-[#eddcc0] hover:bg-[#fff8e6]"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export function App() {
  const initialPurchase = readPurchaseSuccessFromUrl();
  const [activeTab, setActiveTab] = useState<AppTab>(() => readInitialTabFromUrl());
  const [siteStyle, setSiteStyle] = useState<SiteStyle>(() => readInitialSiteStyle());
  const [cartOpen, setCartOpen] = useState<boolean>(false);
  const [purchaseSessionId, setPurchaseSessionId] = useState<string | null>(
    initialPurchase.sessionId
  );
  const [showPurchaseSuccess, setShowPurchaseSuccess] = useState<boolean>(
    initialPurchase.active
  );
  const [focusedStoryId, setFocusedStoryId] = useState<string | null>(null);
  const [storyRequestKey, setStoryRequestKey] = useState(0);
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
    if (tab === "stories") {
      setFocusedStoryId(storyId ?? null);
      setStoryRequestKey((k) => k + 1);
    } else if (storyId) {
      setFocusedStoryId(storyId);
    }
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

  const handleSelectSiteStyle = (nextStyle: SiteStyle) => {
    setSiteStyle(nextStyle);
    try {
      window.localStorage.setItem(STYLE_STORAGE_KEY, nextStyle);
    } catch {
      // ignore storage errors
    }
    if (activeTab !== "home") {
      clearPurchaseQuery();
      setActiveTab("home");
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col text-[#3d2817]">
      <StyleSwitcherBar activeStyle={siteStyle} onSelectStyle={handleSelectSiteStyle} />
      <Navbar
        activeTab={activeTab}
        siteStyle={siteStyle}
        onSelectTab={(tab) => handleNavigate(tab)}
        onOpenStickers={() => handleOpenPlayground("stickers")}
        onOpenCart={() => setCartOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onBrowseBookshop={() => handleNavigate("shop")}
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
            {activeTab === "home" && (
              <HomeHub
                siteStyle={siteStyle}
                onNavigate={handleNavigate}
                onOpenCart={() => setCartOpen(true)}
              />
            )}

            {/* BOOKS SECTION: 24-Page Books | Phonics & Sight Words */}
            {(activeTab === "stories" || activeTab === "phonics") && (
              <>
                <SectionSubNav
                  sectionLabel="Books and Reading"
                  activeTab={activeTab}
                  items={[
                    { id: "stories", label: "24-Page Books", icon: BookOpen },
                    { id: "phonics", label: "Phonics & Sight Words", icon: Sparkles },
                  ]}
                  onSelect={(tab) => handleNavigate(tab)}
                />
                {activeTab === "stories" ? (
                  <StoryReader
                    initialStoryId={focusedStoryId}
                    requestKey={storyRequestKey}
                    onShowOnAtlas={(storyId) => {
                      setFocusedStoryId(storyId ?? null);
                      handleNavigate("atlas", storyId);
                    }}
                  />
                ) : (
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
              </>
            )}

            {/* PLAY SECTION: Play & Feelings | Sing With Bennie | Free Printables */}
            {(activeTab === "play" || activeTab === "sing" || activeTab === "printables") && (
              <>
                <SectionSubNav
                  sectionLabel="Kids Play, Music & Crafts Section"
                  activeTab={activeTab}
                  items={[
                    { id: "play", label: "Play & Feelings", icon: Heart },
                    { id: "sing", label: "Sing With Bennie", icon: Music },
                    { id: "printables", label: "Free Printables", icon: Printer },
                  ]}
                  onSelect={(tab) => handleNavigate(tab)}
                />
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
                {activeTab === "sing" && (
                  <>
                    <StorybookBanner
                      imageSrc="/art/bennie-campfire-party.jpg"
                      imageAlt="Bennie the Cat at a whimsical lantern-lit campfire party with star cupcakes, puppets, bear, and friends"
                      badge="Whiskerly Woods Music House"
                      title="Sing With Bennie"
                      subtitle="Clap along, tap rhythm pads, and sing glowing early-reader melodies with Maestro Melody and Bennie."
                      tone="sky"
                    />
                    <SingWithBennie />
                  </>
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

            {/* WORLD SECTION: 4-Season World Atlas | Characters & World Bible */}
            {(activeTab === "atlas" || activeTab === "bible") && (
              <>
                <SectionSubNav
                  sectionLabel="Whiskerly Woods World Section"
                  activeTab={activeTab}
                  items={[
                    { id: "atlas", label: "4-Season World Atlas", icon: Compass },
                    { id: "bible", label: "Characters & World Bible", icon: Library },
                  ]}
                  onSelect={(tab) => handleNavigate(tab)}
                />
                {activeTab === "atlas" ? (
                  <>
                    <StorybookBanner
                      imageSrc="/art/bennie-clouds-banner.jpg"
                      imageAlt="Bennie the Cat floating above Whiskerly Woods on watercolor clouds"
                      badge="Whiskerly Woods Geography"
                      title="Interactive 4-Season World Atlas"
                      subtitle="Explore Spring, Summer, Autumn, and Snuggle Season across all 52 Whiskerly Woods places and character homes."
                      tone="sage"
                    />
                    <WorldAtlas
                      initialStoryId={focusedStoryId}
                      onOpenStory={(storyId) => handleNavigate("stories", storyId)}
                    />
                  </>
                ) : (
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
              </>
            )}

            {/* BOOKSHOP SECTION */}
            {activeTab === "shop" && (
              <>
                <StorybookBanner
                  imageSrc="/art/bennie-lost-toy-cover.jpg"
                  imageAlt="Bennie and the Lost Toy official watercolor cover"
                  badge="Official Bennie Bookshop"
                  title="Books, Instant Digital Packs & Personalized Editions"
                  subtitle="Add digital storybooks and printable packs to your unified cart, explore Volume 1 stories, and sign up for paperback launch alerts."
                  tone="terracotta"
                />
                <BookshopAndAuthor
                  onReadBook001={() => handleNavigate("stories", "book-001-lost-toy")}
                  onReadBook002={() => handleNavigate("stories", "book-002-surprise-party")}
                  onOpenBookplate={() => handleNavigate("printables", undefined, "bookplate")}
                  onOpenCart={() => setCartOpen(true)}
                  onOpenClub={() => handleNavigate("club")}
                />
              </>
            )}

            {/* LITTLE PAWS CLUB SECTION */}
            {activeTab === "club" && (
              <LittlePawsClub
                onOpenShop={() => handleNavigate("shop")}
                onOpenReadAlong={() => handleNavigate("stories", "book-001-lost-toy")}
                onOpenAtlas={() => handleNavigate("atlas")}
              />
            )}

            {/* ABOUT CREATOR SECTION */}
            {activeTab === "about" && <AboutCreator onNavigate={handleNavigate} />}

            {/* OWNER MASTER STUDIO SECTION (Grown-Ups Gate) */}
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
          </>
        )}
      </main>

      <footer className="no-print border-t border-[#f0e2c6] bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs font-semibold text-[#5c4330] sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="font-display text-sm font-bold text-[#2d1e12]">
              Bennie the Cat Media Co.
            </span>
            <span>·</span>
            <span>Created by Josie M. Morris</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => handleNavigate("stories")} className="hover:text-[#1e78c8]">
              Stories
            </button>
            <button onClick={() => handleNavigate("play")} className="hover:text-[#1e78c8]">
              Play
            </button>
            <button onClick={() => handleNavigate("atlas")} className="hover:text-[#1e78c8]">
              World
            </button>
            <button onClick={() => handleNavigate("shop")} className="hover:text-[#1e78c8]">
              Bookshop
            </button>
            <button onClick={() => handleNavigate("club")} className="hover:text-[#1e78c8]">
              Little Paws Club
            </button>
            <button onClick={() => handleNavigate("about")} className="hover:text-[#1e78c8]">
              About Josie
            </button>
            <button onClick={() => handleNavigate("studio")} className="hover:text-[#1e78c8]">
              Grown-Ups
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
