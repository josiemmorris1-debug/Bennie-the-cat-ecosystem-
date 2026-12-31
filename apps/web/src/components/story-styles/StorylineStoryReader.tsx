import { useEffect, useRef } from "react";
import { BOOK_VOLUMES } from "@bennie/canon";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Columns2,
  Compass,
  FileText,
  HelpCircle,
  Search,
  Square,
  Volume2,
} from "lucide-react";
import {
  cleanPublicText,
  getBookCoverArt,
  getPublicBookTitle,
  getSectionTone,
  type StoryReaderViewProps,
} from "../StoryReader";
import { playGentleTryAgain, playSuccessChime } from "../../utils/audio";
import { awardKidStar } from "../../utils/kidRewards";
import { speakText } from "../../utils/speech";

export function StorylineStoryReader(props: StoryReaderViewProps) {
  const {
    isBookOpen,
    shelfSearch,
    setShelfSearch,
    shelfFilter,
    setShelfFilter,
    shelfBooks,
    selectedBookNum,
    handleSelectBook,
    pkg,
    primaryLoc,
    handleBackToShelf,
    viewMode,
    setViewMode,
    isSpeaking,
    handleReadVisiblePages,
    handleStop,
    onShowOnAtlas,
    atlasStoryId,
    showQuiz,
    setShowQuiz,
    visiblePages,
    visiblePageNumbers,
    renderBookPageCard,
    quizQuestions,
    quizAnswers,
    setQuizAnswers,
    currentPageNum,
    goPrev,
    goNext,
    activeWord,
    handleWordClick,
    sightWords,
  } = props;

  const rowRef = useRef<HTMLDivElement | null>(null);

  const scrollRow = (dir: "left" | "right") => {
    rowRef.current?.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
  };

  useEffect(() => {
    rowRef.current?.scrollTo({ left: 0 });
  }, [shelfSearch, shelfFilter]);

  if (!isBookOpen) {
    return (
      <div className="page-fade bg-white">
        <section className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 lg:px-8">
          {/* Compact dark featured-story banner + search bar */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#182230] px-6 py-4 text-white sm:flex-row">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectBook(pkg.bookNumber)}
                className="shrink-0"
              >
                <img
                  src={getBookCoverArt(pkg.bookNumber)}
                  alt={`${getPublicBookTitle(pkg.bookNumber, pkg.title)} cover`}
                  className="h-14 w-14 rounded-lg object-cover ring-2 ring-[#1a9ba8]"
                />
              </button>
              <div>
                <div className="font-display text-lg font-extrabold tracking-wide text-[#1a9ba8] uppercase sm:text-xl">
                  {getPublicBookTitle(pkg.bookNumber, pkg.title)}
                </div>
                <div className="text-xs font-semibold text-white/80">
                  24-Page Illustrated Read-Along · Written by Josie M. Morris
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6b7280]" />
                <input
                  type="search"
                  value={shelfSearch}
                  onChange={(e) => setShelfSearch(e.target.value)}
                  placeholder="Search all 250 books..."
                  aria-label="Search all 250 books"
                  className="w-56 rounded-lg bg-white py-2 pr-3 pl-9 text-sm font-semibold text-[#182230] placeholder-[#6b7280] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => handleSelectBook(pkg.bookNumber)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1a9ba8] px-4 py-2 text-xs font-extrabold tracking-wide text-white uppercase hover:bg-[#15808b]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Read Now
              </button>
            </div>
          </div>

          {/* Volume filter row */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setShelfSearch("");
                setShelfFilter("featured");
              }}
              className={`rounded-lg px-3 py-1.5 text-xs font-extrabold tracking-wide uppercase transition ${
                !shelfSearch && shelfFilter === "featured"
                  ? "bg-[#182230] text-white"
                  : "bg-[#f3f4f6] text-[#182230] hover:bg-[#e5e7eb]"
              }`}
            >
              Featured Books
            </button>
            {BOOK_VOLUMES.map((vol) => (
              <button
                key={vol.volumeNumber}
                type="button"
                onClick={() => {
                  setShelfSearch("");
                  setShelfFilter(vol.volumeNumber);
                }}
                title={`Volume ${vol.volumeNumber}: ${vol.theme}`}
                className={`rounded-lg px-3 py-1.5 text-xs font-extrabold tracking-wide uppercase transition ${
                  !shelfSearch && shelfFilter === vol.volumeNumber
                    ? "bg-[#1a9ba8] text-white"
                    : "bg-[#f3f4f6] text-[#182230] hover:bg-[#e5e7eb]"
                }`}
              >
                Vol. {vol.volumeNumber}
              </button>
            ))}
          </div>

          {/* Horizontal scrollable book row */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold tracking-wide text-[#1a9ba8] uppercase">
                {shelfSearch.trim()
                  ? `Showing ${shelfBooks.length} matching ${shelfBooks.length === 1 ? "book" : "books"}`
                  : shelfFilter === "featured"
                    ? "Featured 24-Page Books"
                    : `Volume ${shelfFilter}`}
              </h2>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollRow("left")}
                  aria-label="Scroll books left"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d1d5db] bg-white text-[#182230] hover:bg-[#f3f4f6]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollRow("right")}
                  aria-label="Scroll books right"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#d1d5db] bg-white text-[#182230] hover:bg-[#f3f4f6]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div ref={rowRef} className="mt-3 flex gap-4 overflow-x-auto pb-3">
              {shelfBooks.map((b) => {
                const active = b.bookNumber === selectedBookNum;
                return (
                  <button
                    key={b.bookNumber}
                    type="button"
                    onClick={() => handleSelectBook(b.bookNumber)}
                    className={`group w-40 shrink-0 overflow-hidden rounded-xl border bg-white text-left shadow-2xs transition hover:-translate-y-0.5 hover:shadow-md ${
                      active ? "border-[#1a9ba8] ring-2 ring-[#1a9ba8]/40" : "border-[#e5e7eb]"
                    }`}
                  >
                    <img
                      src={getBookCoverArt(b.bookNumber)}
                      alt={`${getPublicBookTitle(b.bookNumber, b.title)} cover`}
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <div className="p-2.5">
                      <div className="line-clamp-2 text-xs font-extrabold text-[#1f2937] group-hover:text-[#1a9ba8]">
                        {getPublicBookTitle(b.bookNumber, b.title)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {shelfBooks.length === 0 && (
              <p className="mt-4 text-center text-xs font-semibold text-[#6b7280]">
                No books matched &ldquo;{shelfSearch}&rdquo;. Try another title or theme!
              </p>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-fade grid gap-6 xl:grid-cols-[1fr_290px]">
      <div className="overflow-hidden rounded-2xl border border-[#e5e7eb] bg-white shadow-sm">
        {/* Minimal dark toolbar matching the shelf banner */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#182230] px-4 py-4 text-white sm:px-6">
          <div className="space-y-1">
            <button
              type="button"
              onClick={handleBackToShelf}
              className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-extrabold text-white transition hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Books
            </button>
            <div className="text-xs font-extrabold tracking-wide text-[#1a9ba8] uppercase">
              24-Page Illustrated Storybook · Volume {pkg.volumeNumber}: {pkg.volumeTheme}
            </div>
            <h2 className="font-display text-xl font-extrabold text-white sm:text-2xl">
              {getPublicBookTitle(pkg.bookNumber, pkg.title)}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!showQuiz &&
              (isSpeaking ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop reading"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3.5 py-2 text-xs font-extrabold text-white hover:bg-rose-700"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReadVisiblePages}
                  aria-label="Read aloud"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#1a9ba8] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#15808b]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Read Aloud
                </button>
              ))}

            {/* Spread vs Single-Page Toggle */}
            <div className="inline-flex rounded-lg bg-white/10 p-0.5 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => setViewMode("spread")}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 transition ${
                  viewMode === "spread" ? "bg-[#1a9ba8] text-white" : "text-white hover:bg-white/10"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                Open Book
              </button>
              <button
                type="button"
                onClick={() => setViewMode("single")}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 transition ${
                  viewMode === "single" ? "bg-[#1a9ba8] text-white" : "text-white hover:bg-white/10"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Single Page
              </button>
            </div>

            <button
              type="button"
              onClick={() => onShowOnAtlas(atlasStoryId)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-transparent px-3.5 py-2 text-xs font-extrabold text-white hover:bg-white/10"
            >
              <Compass className="h-3.5 w-3.5" />
              View on Atlas
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          {/* Book Stage: Open 2-Page Spread, Single Page, OR End-of-Book Quiz */}
          {!showQuiz ? (
            <div>
              {viewMode === "spread" && visiblePages.length === 2 ? (
                <div className="rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-1.5">
                  <div className="grid grid-cols-1 overflow-hidden rounded-lg bg-white md:grid-cols-2">
                    {renderBookPageCard(visiblePages[0], "left")}
                    {renderBookPageCard(visiblePages[1], "right")}
                  </div>
                </div>
              ) : visiblePages.length === 1 ? (
                <div className="flex flex-col items-center">
                  {renderBookPageCard(visiblePages[0], "solo")}
                </div>
              ) : null}
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-xl bg-[#182230] p-5 text-center text-white">
                <div className="font-display text-xl font-extrabold">
                  🎉 You Finished All 24 Pages of &ldquo;{getPublicBookTitle(pkg.bookNumber, pkg.title)}&rdquo;!
                </div>
                <p className="mt-1 text-sm font-semibold text-white/85">
                  Answer these 2 quick Story Trail questions to earn reading stars.
                </p>
              </div>

              {quizQuestions.map((q, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div key={q.question} className="rounded-xl border border-[#e5e7eb] bg-white p-4">
                    <div className="flex items-start gap-2 font-extrabold text-[#182230]">
                      <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1a9ba8]" />
                      <span>{q.question}</span>
                    </div>
                    <div className="mt-3 grid gap-2">
                      {q.options.map((opt, oIdx) => {
                        const picked = chosen === oIdx;
                        const right = oIdx === q.correctIndex;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => {
                              const alreadyRight = quizAnswers[qIdx] === q.correctIndex;
                              setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                              if (right) {
                                playSuccessChime();
                                if (!alreadyRight) {
                                  awardKidStar("story-explorer", 2);
                                }
                              } else {
                                playGentleTryAgain();
                              }
                            }}
                            className={`rounded-lg border px-4 py-2.5 text-left text-sm font-bold transition ${
                              picked && right
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                : picked && !right
                                  ? "border-amber-400 bg-amber-50 text-amber-900"
                                  : "border-[#e5e7eb] bg-[#f9fafb] text-[#182230] hover:bg-[#f3f4f6]"
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                    {chosen !== undefined && (
                      <div
                        className={`mt-2 flex items-center gap-1.5 text-xs font-bold ${
                          isCorrect ? "text-emerald-700" : "text-amber-700"
                        }`}
                      >
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="h-4 w-4" />
                            Great reading! You got it!
                          </>
                        ) : (
                          <>Hint: {q.hint}</>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {selectedBookNum < 250 && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => handleSelectBook(selectedBookNum + 1)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1a9ba8] px-5 py-2.5 text-sm font-extrabold text-white hover:bg-[#15808b]"
                  >
                    Read Next 24-Page Book
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Turn Page Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#e5e7eb] pt-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={!showQuiz && currentPageNum === 1}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#f3f4f6] px-4 py-2 text-sm font-extrabold text-[#182230] transition hover:bg-[#e5e7eb] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="text-center text-xs font-extrabold text-[#182230]">
              {showQuiz
                ? "End-of-Book Story Quiz"
                : visiblePages.length === 2
                  ? `Pages ${visiblePages[0].pageNumber}–${visiblePages[1].pageNumber} of 24`
                  : `Page ${currentPageNum} of 24`}
              <span className="ml-2 hidden text-[11px] font-semibold text-[#6b7280] sm:inline">
                (Use ← → arrow keys to turn pages)
              </span>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={showQuiz}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1a9ba8] px-4 py-2 text-sm font-extrabold text-white transition hover:bg-[#15808b] disabled:opacity-40"
            >
              {currentPageNum >= 24 && !showQuiz ? "Story Quiz" : "Turn Page"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Complete 24-Page Jump Strip */}
          <div className="mt-4 rounded-xl border border-[#e5e7eb] bg-[#f9fafb] p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold text-[#182230]">
              <span>All 24 Pages in Order (Click any page to jump):</span>
              <span className="flex flex-wrap gap-2 text-[10px]">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#f5b400]" /> 1–2 Cover
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#f26a2e]" /> 3–8 Story
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#8b5cf6]" /> 9 &amp; 16 Paws
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#2f96eb]" /> 10–19 Mini Tales
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-[#2ea44f]" /> 20–24 Atlas Maps
                </span>
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {pkg.pages.map((p) => {
                const active = !showQuiz && visiblePageNumbers.includes(p.pageNumber);
                const tone = getSectionTone(p.section);
                return (
                  <button
                    key={p.pageNumber}
                    type="button"
                    onClick={() => {
                      handleStop();
                      setShowQuiz(false);
                      props.setCurrentPageNum(p.pageNumber);
                    }}
                    className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-extrabold transition ${
                      active ? "bg-[#182230] text-white" : `${tone.badge} hover:opacity-80`
                    }`}
                    title={`Page ${p.pageNumber}: ${cleanPublicText(p.heading)}`}
                    aria-label={`Go to page ${p.pageNumber}`}
                  >
                    {p.pageNumber}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  handleStop();
                  setShowQuiz(true);
                }}
                className={`rounded-md px-2.5 text-xs font-extrabold transition ${
                  showQuiz ? "bg-[#182230] text-white" : "bg-white text-[#182230] hover:bg-[#e5e7eb]"
                }`}
              >
                Quiz
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Right Sidebar: Sight Word Helper & Book Learning Goals */}
      <aside className="space-y-4">
        <div className="rounded-2xl bg-[#182230] p-5 text-white">
          <div className="text-xs font-extrabold tracking-wide text-[#1a9ba8] uppercase">
            Sight Words &amp; Phonics Helper
          </div>
          {activeWord ? (
            <div className="mt-3 rounded-xl bg-white p-4 text-[#182230] shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold">{activeWord.word}</span>
                <button
                  type="button"
                  onClick={() => speakText(activeWord.word, { rate: 0.85 })}
                  className="rounded-lg bg-[#f3f4f6] p-2 text-[#1a9ba8] hover:bg-[#e5e7eb]"
                  aria-label="Hear word"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              {activeWord.phonics && (
                <div className="mt-1 font-mono text-sm font-bold text-[#1a9ba8]">
                  {activeWord.phonics}
                </div>
              )}
              <p className="mt-2 text-sm text-[#182230]">{activeWord.meaning}</p>
              <p className="mt-2 rounded-lg bg-[#f3f4f6] p-2.5 text-xs italic text-[#182230]">
                &ldquo;{activeWord.example}&rdquo;
              </p>
            </div>
          ) : (
            <p className="mt-2 text-xs font-semibold text-white/80">
              Tap any highlighted word inside the book—or pick a word below—to hear it aloud and
              practice sounding it out!
            </p>
          )}

          <div className="mt-3 flex flex-wrap gap-1.5">
            {sightWords.map((sw) => (
              <button
                key={sw.word}
                type="button"
                onClick={() => handleWordClick(sw)}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                  activeWord?.word === sw.word
                    ? "bg-[#1a9ba8] text-white"
                    : "bg-white/10 text-white hover:bg-white/20"
                }`}
              >
                🔊 {sw.word}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 rounded-2xl border border-[#e5e7eb] bg-white p-5 text-xs text-[#182230]">
          <div className="font-extrabold tracking-wide text-[#1a9ba8] uppercase">
            Inside This 24-Page Book
          </div>
          <div>
            <strong className="text-[#1a9ba8]">Emotional Focus:</strong> {pkg.emotion.emotion}
          </div>
          <div>
            <strong className="text-[#1a9ba8]">Blue Bow Clue:</strong> {pkg.emotion.blueBowExpression}
          </div>
          <div>
            <strong className="text-[#1a9ba8]">Primary Landmark:</strong>{" "}
            {primaryLoc?.name ?? "Bennie's Cozy Cottage"}
          </div>
          <div>
            <strong className="text-[#1a9ba8]">Includes:</strong> 2 opening pages, 6-page Main
            Story, 2 Bennie&apos;s Paws Pages, 3 Mini Tales (9p), and 5 Whiskerly Woods Trail Map
            pages.
          </div>
        </div>
      </aside>
    </div>
  );
}
