import { useState } from "react";
import { Navbar, type AppTab } from "./components/Navbar";
import { HomeHub } from "./components/HomeHub";
import { WorldAtlas } from "./components/WorldAtlas";
import { StoryReader } from "./components/StoryReader";
import { PhonicsGames } from "./components/PhonicsGames";
import { SingWithBennie } from "./components/SingWithBennie";
import { WorldBible } from "./components/WorldBible";
import { MasterStudio } from "./components/MasterStudio";
import { PrintablesStudio } from "./components/PrintablesStudio";

export function App() {
  const [activeTab, setActiveTab] = useState<AppTab>("home");
  const [focusedStoryId, setFocusedStoryId] = useState<string | null>(null);

  const handleNavigate = (tab: AppTab, storyId?: string) => {
    if (storyId) setFocusedStoryId(storyId);
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#fdf8ef] text-[#2b241d]">
      <Navbar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === "home" && <HomeHub onNavigate={handleNavigate} />}
        {activeTab === "atlas" && (
          <WorldAtlas
            initialStoryId={focusedStoryId}
            onOpenStory={(storyId) => handleNavigate("stories", storyId)}
          />
        )}
        {activeTab === "stories" && (
          <StoryReader
            initialStoryId={focusedStoryId}
            onShowOnAtlas={(storyId) => handleNavigate("atlas", storyId)}
          />
        )}
        {activeTab === "phonics" && <PhonicsGames />}
        {activeTab === "sing" && <SingWithBennie />}
        {activeTab === "bible" && <WorldBible />}
        {activeTab === "studio" && <MasterStudio />}
        {activeTab === "printables" && <PrintablesStudio />}
      </main>
    </div>
  );
}
