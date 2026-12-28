import { useState } from "react";
import { Navbar, type AppTab } from "./components/Navbar";
import { HomeHub } from "./components/HomeHub";
import { WorldAtlas } from "./components/WorldAtlas";
import { StoryReader } from "./components/StoryReader";
import { PhonicsGames } from "./components/PhonicsGames";
import { SingWithBennie } from "./components/SingWithBennie";
import { WorldBible } from "./components/WorldBible";
import { MasterStudio } from "./components/MasterStudio";
import { PrintablesStudio, type PrintableKind } from "./components/PrintablesStudio";
import { StorybookBanner } from "./components/StorybookBanner";

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [focusedStoryId, setFocusedStoryId] = useState<string | null>(null);
  const [focusedPrintableKind, setFocusedPrintableKind] = useState<PrintableKind>("story-map");

  const handleNavigate = (tab: AppTab, storyId?: string, printableKind?: PrintableKind) => {
    if (storyId) setFocusedStoryId(storyId);
    if (tab === "printables") {
      setFocusedPrintableKind(printableKind ?? "story-map");
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col text-[#3d2817]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === "printables") {
            setFocusedPrintableKind("story-map");
          }
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === "home" && <HomeHub onNavigate={handleNavigate} />}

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
              subtitle="Listen along, tap glowing sight words to hear phonics tips, and trace Bennie's journey on the World Atlas."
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

        {activeTab === "studio" && (
          <>
            <StorybookBanner
              imageSrc="/art/bennie-lost-toy-cover.jpg"
              imageAlt="Bennie and the Lost Toy cover by Josie M. Morris"
              badge="Founder & CEO Command Center"
              title="Bennie Master Studio"
              subtitle="250-Book Publishing Empire, Owner Approval Queue, Order Engine (KDP + Lulu Direct), and BENNIE-AOS-001."
              tone="sage"
            />
            <MasterStudio />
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
          <div>Whiskerly Woods · Soft Whimsical Watercolor Storybook Ecosystem</div>
        </div>
      </footer>
    </div>
  );
}
