import { useRef } from "react";
import { BOOK_VOLUMES } from "@bennie/canon";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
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

const VOLUME_THEME_PLACEHOLDER = "To be consolidated";
const VOLUME_THEME_FALLBACK = "More stories coming soon";

export function DrSeussStoryReader(props: StoryReaderViewProps) {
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

  const bookGridRef = useRef<HTMLDivElement>(null);

  const scrollToBookGrid = () => {
    bookGridRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!isBookOpen) {
    return (
      <div className="page-fade bg-white">
        <section className="mx-auto max-w-6xl px-4 pt-5 pb-12 sm:px-6 lg:px-8">
          {/* Cyan-gradient full-bleed banner */}
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-[#24c6f5] via-[#3bd2fa] to-[#1ab5e8] shadow-lg">
            <div className="grid gap-6 p-7 text-center text-white md:grid-cols-12 md:p-10 md:text-left">
              <div className="flex flex-col items-center justify-center md:col-span-7 md:items-start">
                <span className="text-xs font-extrabold tracking-widest uppercase">
                  24-Page Illustrated Storybook
                </span>
                <h1 className="mt-2 font-display text-4xl leading-[0.95] font-extrabold tracking-tight uppercase drop-shadow-[0_4px_0_rgba(16,86,138,0.35)] sm:text-5xl">
                  {getPublicBookTitle(pkg.bookNumber, pkg.title)}
                </h1>

                <div className="relative mt-6 w-full max-w-sm">
                  <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#1ab5e8]" />
                  <input
                    type="search"
                    value={shelfSearch}
                    onChange={(e) => setShelfSearch(e.target.value)}
                    placeholder="Search all 250 books..."
                    aria-label="Search all 250 books"
                    className="w-full rounded-full border-none bg-white py-2.5 pr-4 pl-10 text-sm font-bold text-[#182230] placeholder:text-[#8fb9c9] focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectBook(pkg.bookNumber)}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#f26a2e] px-7 py-3 text-sm font-extrabold text-white shadow-md drop-shadow-sm transition hover:scale-105 hover:bg-[#dc561b]"
                >
                  <BookOpen className="h-4 w-4" />
                  Read Now
                </button>
              </div>

              <div className="md:col-span-5">
                <button
                  type="button"
                  onClick={() => handleSelectBook(pkg.bookNumber)}
                  className="block w-full overflow-hidden rounded-3xl border-4 border-white shadow-xl transition hover:scale-[1.02]"
                >
                  <img
                    src={getBookCoverArt(pkg.bookNumber)}
                    alt={`${getPublicBookTitle(pkg.bookNumber, pkg.title)} cover`}
                    className="aspect-[4/3] w-full object-cover"
                  />
                </button>
              </div>
            </div>
          </div>

          {/* Bento-tile grid: Featured + each Volume (hidden while searching so results aren't pushed off-screen) */}
          {!shelfSearch.trim() && (
            <div className="mt-6 grid gap-5 md:grid-cols-3">
              <button
                type="button"
                onClick={() => {
                  setShelfSearch("");
                  setShelfFilter("featured");
                  scrollToBookGrid();
                }}
                className="group relative h-48 overflow-hidden rounded-3xl text-left shadow-md"
              >
                <img
                  src={getBookCoverArt(1)}
                  alt="Featured Books"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#182230]/85 via-[#182230]/20 to-transparent" />
                <div className="absolute right-5 bottom-4 left-5">
                  <div className="font-display text-xl font-extrabold text-white uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.3)]">
                    Featured Books
                  </div>
                  <div className="text-xs font-bold text-white/90">Start here!</div>
                </div>
                {!shelfSearch && shelfFilter === "featured" && (
                  <span className="absolute top-3 right-3 rounded-full bg-[#f26a2e] px-3 py-1 text-[10px] font-extrabold text-white uppercase">
                    Selected
                  </span>
                )}
              </button>

              {BOOK_VOLUMES.map((vol) => (
                <button
                  key={vol.volumeNumber}
                  type="button"
                  onClick={() => {
                    setShelfSearch("");
                    setShelfFilter(vol.volumeNumber);
                    scrollToBookGrid();
                  }}
                  title={`Volume ${vol.volumeNumber}: ${vol.theme}`}
                  className="group relative h-48 overflow-hidden rounded-3xl text-left shadow-md"
                >
                  <img
                    src={getBookCoverArt(vol.startBook)}
                    alt={`Volume ${vol.volumeNumber}`}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#182230]/85 via-[#182230]/20 to-transparent" />
                  <div className="absolute right-5 bottom-4 left-5">
                    <div className="font-display text-xl font-extrabold text-white uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.3)]">
                      Vol. {vol.volumeNumber}
                    </div>
                    <div className="line-clamp-1 text-xs font-bold text-white/90">
                      {vol.theme === VOLUME_THEME_PLACEHOLDER ? VOLUME_THEME_FALLBACK : vol.theme}
                    </div>
                  </div>
                  {!shelfSearch && shelfFilter === vol.volumeNumber && (
                    <span className="absolute top-3 right-3 rounded-full bg-[#f26a2e] px-3 py-1 text-[10px] font-extrabold text-white uppercase">
                      Selected
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}

          {shelfSearch.trim() && (
            <p className="mt-6 text-center text-xs font-extrabold tracking-wide text-[#182230] uppercase">
              Showing {shelfBooks.length} matching {shelfBooks.length === 1 ? "book" : "books"}
            </p>
          )}

          {/* Book cover grid */}
          <div
            ref={bookGridRef}
            className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6"
          >
            {shelfBooks.map((b) => {
              const active = b.bookNumber === selectedBookNum;
              return (
                <button
                  key={b.bookNumber}
                  type="button"
                  onClick={() => handleSelectBook(b.bookNumber)}
                  className="group flex flex-col items-center text-center transition hover:-translate-y-1"
                >
                  <div
                    className={`w-full overflow-hidden rounded-3xl border-4 bg-white shadow-md ${
                      active ? "border-[#24c6f5]" : "border-[#eaf9ff]"
                    }`}
                  >
                    <img
                      src={getBookCoverArt(b.bookNumber)}
                      alt={`${getPublicBookTitle(b.bookNumber, b.title)} cover`}
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 font-display text-sm font-extrabold text-[#182230] uppercase group-hover:text-[#1ab5e8]">
                    {getPublicBookTitle(b.bookNumber, b.title)}
                  </span>
                </button>
              );
            })}
          </div>

          {shelfBooks.length === 0 && (
            <p className="mt-6 text-center text-xs font-extrabold text-[#182230]">
              No books matched &ldquo;{shelfSearch}&rdquo;. Try another title or theme!
            </p>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="page-fade grid gap-6 xl:grid-cols-[1fr_290px]">
      <div className="overflow-hidden rounded-3xl bg-white shadow-sm">
        {/* Cyan-gradient reader toolbar strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-[#24c6f5] via-[#3bd2fa] to-[#1ab5e8] px-4 py-4 text-white sm:px-6">
          <div className="space-y-1">
            <button
              type="button"
              onClick={handleBackToShelf}
              className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#1ab5e8] transition hover:bg-[#eaf9ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Books
            </button>
            <div className="text-xs font-extrabold tracking-wide uppercase drop-shadow-[0_1px_0_rgba(0,0,0,0.25)]">
              24-Page Illustrated Storybook · Volume {pkg.volumeNumber}: {pkg.volumeTheme}
            </div>
            <h2 className="font-display text-xl font-extrabold uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.3)] sm:text-2xl">
              {getPublicBookTitle(pkg.bookNumber, pkg.title)}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!showQuiz &&
              (isSpeaking ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop reading"
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm drop-shadow-sm transition hover:bg-rose-700"
                >
                  <Square className="h-4 w-4 fill-current" />
                  Stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReadVisiblePages}
                  aria-label="Read aloud"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm drop-shadow-sm transition hover:bg-[#dc561b]"
                >
                  <Volume2 className="h-4 w-4" />
                  Read Aloud
                </button>
              ))}

            {/* Spread vs Single-Page Toggle */}
            <div className="inline-flex rounded-full bg-white/20 p-0.5 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => setViewMode("spread")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition ${
                  viewMode === "spread" ? "bg-white text-[#1ab5e8]" : "text-white hover:bg-white/10"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                Open Book
              </button>
              <button
                type="button"
                onClick={() => setViewMode("single")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition ${
                  viewMode === "single" ? "bg-white text-[#1ab5e8]" : "text-white hover:bg-white/10"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Single Page
              </button>
            </div>

            <button
              type="button"
              onClick={() => onShowOnAtlas(atlasStoryId)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#182230] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-sm drop-shadow-sm hover:bg-[#0f1824]"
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
                <div className="rounded-3xl border-4 border-[#24c6f5] bg-[#eaf9ff] p-1.5 shadow-sm">
                  <div className="grid grid-cols-1 overflow-hidden rounded-3xl bg-white md:grid-cols-2">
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
              <div className="rounded-3xl bg-gradient-to-r from-[#24c6f5] to-[#1ab5e8] p-5 text-center text-white">
                <div className="font-display text-xl font-extrabold uppercase drop-shadow-[0_2px_0_rgba(0,0,0,0.3)]">
                  🎉 You Finished All 24 Pages of &ldquo;{getPublicBookTitle(pkg.bookNumber, pkg.title)}&rdquo;!
                </div>
                <p className="mt-1 text-sm font-semibold">
                  Answer these 2 quick Story Trail questions to earn reading stars.
                </p>
              </div>

              {quizQuestions.map((q, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div key={q.question} className="rounded-3xl border-2 border-[#24c6f5] bg-white p-4">
                    <div className="flex items-start gap-2 font-extrabold text-[#182230]">
                      <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1ab5e8]" />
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
                            className={`rounded-full border-2 px-4 py-2.5 text-left text-sm font-bold transition ${
                              picked && right
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                : picked && !right
                                  ? "border-amber-400 bg-amber-50 text-amber-900"
                                  : "border-[#eaf9ff] bg-[#f7fdff] text-[#182230] hover:bg-[#eaf9ff]"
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm drop-shadow-sm hover:bg-[#dc561b]"
                  >
                    Read Next 24-Page Book
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Turn Page Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eaf9ff] pt-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={!showQuiz && currentPageNum === 1}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf9ff] px-4 py-2 text-sm font-extrabold text-[#182230] transition hover:bg-[#d2f1ff] disabled:opacity-40"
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
              <span className="ml-2 hidden text-[11px] font-semibold text-[#5c8a9c] sm:inline">
                (Use ← → arrow keys to turn pages)
              </span>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={showQuiz}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-4 py-2 text-sm font-extrabold text-white transition hover:bg-[#dc561b] disabled:opacity-40"
            >
              {currentPageNum >= 24 && !showQuiz ? "Story Quiz" : "Turn Page"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Complete 24-Page Jump Strip */}
          <div className="mt-4 rounded-3xl border border-[#eaf9ff] bg-[#f7fdff] p-3">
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
                    className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-extrabold transition ${
                      active ? "bg-[#1ab5e8] text-white" : `${tone.badge} hover:opacity-80`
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
                className={`rounded-full px-2.5 text-xs font-extrabold transition ${
                  showQuiz ? "bg-[#1ab5e8] text-white" : "bg-[#eaf9ff] text-[#182230] hover:bg-[#d2f1ff]"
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
        <div className="rounded-3xl bg-gradient-to-br from-[#24c6f5] to-[#1ab5e8] p-5 text-white">
          <div className="text-xs font-extrabold tracking-wide uppercase drop-shadow-[0_1px_0_rgba(0,0,0,0.25)]">
            Sight Words &amp; Phonics Helper
          </div>
          {activeWord ? (
            <div className="mt-3 rounded-3xl bg-white p-4 text-[#182230] shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold">{activeWord.word}</span>
                <button
                  type="button"
                  onClick={() => speakText(activeWord.word, { rate: 0.85 })}
                  className="rounded-full bg-[#eaf9ff] p-2 text-[#1ab5e8] hover:bg-[#d2f1ff]"
                  aria-label="Hear word"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              {activeWord.phonics && (
                <div className="mt-1 font-mono text-sm font-bold text-[#f26a2e]">
                  {activeWord.phonics}
                </div>
              )}
              <p className="mt-2 text-sm text-[#182230]">{activeWord.meaning}</p>
              <p className="mt-2 rounded-2xl bg-[#eaf9ff] p-2.5 text-xs italic text-[#182230]">
                &ldquo;{activeWord.example}&rdquo;
              </p>
            </div>
          ) : (
            <p className="mt-2 text-xs font-semibold text-white/90">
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
                className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                  activeWord?.word === sw.word
                    ? "bg-[#182230] text-white"
                    : "bg-white text-[#1ab5e8] hover:bg-[#eaf9ff]"
                }`}
              >
                🔊 {sw.word}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 rounded-3xl border-4 border-[#24c6f5] bg-white p-5 text-xs text-[#182230] shadow-xs">
          <div className="font-extrabold tracking-wide text-[#1ab5e8] uppercase">
            Inside This 24-Page Book
          </div>
          <div>
            <strong className="text-[#1ab5e8]">Emotional Focus:</strong> {pkg.emotion.emotion}
          </div>
          <div>
            <strong className="text-[#1ab5e8]">Blue Bow Clue:</strong> {pkg.emotion.blueBowExpression}
          </div>
          <div>
            <strong className="text-[#1ab5e8]">Primary Landmark:</strong>{" "}
            {primaryLoc?.name ?? "Bennie's Cozy Cottage"}
          </div>
          <div>
            <strong className="text-[#1ab5e8]">Includes:</strong> 2 opening pages, 6-page Main
            Story, 2 Bennie&apos;s Paws Pages, 3 Mini Tales (9p), and 5 Whiskerly Woods Trail Map
            pages.
          </div>
        </div>
      </aside>
    </div>
  );
}
