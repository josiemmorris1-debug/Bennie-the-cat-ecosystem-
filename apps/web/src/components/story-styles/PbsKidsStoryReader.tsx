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

const CAROUSEL_TILE_COLORS = [
  "bg-[#f26a2e] text-white",
  "bg-[#00a651] text-white",
  "bg-[#ffe436] text-[#142582]",
  "bg-[#2f96eb] text-white",
  "bg-[#8ce02c] text-[#142582]",
  "bg-[#7c4dff] text-white",
];

export function PbsKidsStoryReader(props: StoryReaderViewProps) {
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

  if (!isBookOpen) {
    return (
      <div className="page-fade space-y-6">
        {/* Royal-blue arched stage with giant circular "ALL BOOKS" button */}
        <section className="relative overflow-hidden bg-[#142582] pt-8 pb-12 text-white">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-6 mx-auto h-[420px] max-w-5xl rounded-t-[50%] bg-[#1d34a8]/65"
          />

          <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 px-4 sm:px-6">
            <button
              type="button"
              onClick={() => {
                setShelfSearch("");
                setShelfFilter("featured");
              }}
              className="group flex h-40 w-40 flex-col items-center justify-center rounded-full bg-[#ffe436] text-[#142582] shadow-[0_16px_36px_-10px_rgba(0,0,0,0.45)] ring-[12px] ring-[#f26a2e] transition hover:scale-105 sm:h-48 sm:w-48"
            >
              <BookOpen className="h-12 w-12 text-[#2856d6] transition group-hover:scale-110 sm:h-14 sm:w-14" />
              <span className="mt-2 font-display text-xl font-extrabold tracking-wide uppercase sm:text-2xl">
                All Books
              </span>
            </button>

            <div className="relative w-full max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-4 h-5 w-5 -translate-y-1/2 text-[#142582]" />
              <input
                type="search"
                value={shelfSearch}
                onChange={(e) => setShelfSearch(e.target.value)}
                placeholder="Search all 250 books..."
                aria-label="Search all 250 books"
                className="w-full rounded-full border-4 border-[#f26a2e] bg-white py-3 pr-5 pl-11 text-sm font-extrabold text-[#142582] placeholder:text-[#5c6fa3] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Volume filter bright pill row */}
        <div className="mx-auto flex max-w-6xl flex-wrap gap-2 px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => {
              setShelfSearch("");
              setShelfFilter("featured");
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-extrabold uppercase transition ${
              !shelfSearch && shelfFilter === "featured"
                ? "bg-[#142582] text-white shadow-xs"
                : "bg-[#eaf0ff] text-[#142582] hover:bg-[#d6e2ff]"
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
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold uppercase transition ${
                !shelfSearch && shelfFilter === vol.volumeNumber
                  ? "bg-[#142582] text-white shadow-xs"
                  : "bg-[#eaf0ff] text-[#142582] hover:bg-[#d6e2ff]"
              }`}
              title={`Volume ${vol.volumeNumber}: ${vol.theme}`}
            >
              Vol. {vol.volumeNumber}
            </button>
          ))}
        </div>

        {/* Horizontal scrolling carousel of flat saturated cover tiles + full grid below */}
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {shelfSearch.trim() && (
            <p className="mb-3 text-xs font-extrabold text-[#142582]">
              Showing {shelfBooks.length} matching {shelfBooks.length === 1 ? "book" : "books"}
            </p>
          )}

          <div key={shelfSearch.trim() || shelfFilter} className="flex gap-4 overflow-x-auto pb-3">
            {shelfBooks.map((b, i) => {
              const active = b.bookNumber === selectedBookNum;
              const coverImg = getBookCoverArt(b.bookNumber);
              const tileColor = CAROUSEL_TILE_COLORS[i % CAROUSEL_TILE_COLORS.length];
              return (
                <button
                  key={b.bookNumber}
                  type="button"
                  onClick={() => handleSelectBook(b.bookNumber)}
                  className={`group flex w-40 shrink-0 flex-col justify-between overflow-hidden rounded-2xl ${tileColor} p-2.5 text-center shadow-md transition hover:-translate-y-1 ${
                    active ? "ring-4 ring-[#f26a2e]" : ""
                  }`}
                >
                  <div className="font-display text-sm leading-tight font-extrabold drop-shadow-xs">
                    {getPublicBookTitle(b.bookNumber, b.title)}
                  </div>
                  <img
                    src={coverImg}
                    alt={`${getPublicBookTitle(b.bookNumber, b.title)} cover`}
                    className="mt-2 aspect-[4/3] w-full rounded-xl object-cover ring-2 ring-white/70 transition group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>

          {shelfBooks.length === 0 && (
            <p className="mt-4 text-center text-xs font-extrabold text-[#5c6fa3]">
              No books matched &ldquo;{shelfSearch}&rdquo;. Try another title or theme!
            </p>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="page-fade grid gap-6 xl:grid-cols-[1fr_290px]">
      <div className="overflow-hidden rounded-[2rem] border-4 border-[#142582] bg-white shadow-sm">
        {/* Royal-blue reader toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#142582] px-4 py-4 text-white sm:px-6">
          <div className="space-y-1">
            <button
              type="button"
              onClick={handleBackToShelf}
              className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-white/25"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Books
            </button>
            <div className="text-xs font-extrabold tracking-wide text-[#ffe436] uppercase">
              24-Page Illustrated Storybook · Volume {pkg.volumeNumber}: {pkg.volumeTheme}
            </div>
            <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
              {getPublicBookTitle(pkg.bookNumber, pkg.title)}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Giant circular read-aloud / stop button */}
            {!showQuiz &&
              (isSpeaking ? (
                <button
                  type="button"
                  onClick={handleStop}
                  aria-label="Stop reading"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-600 text-white shadow-[0_8px_18px_-6px_rgba(0,0,0,0.5)] ring-4 ring-[#f26a2e] transition hover:scale-105"
                >
                  <Square className="h-6 w-6 fill-current" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReadVisiblePages}
                  aria-label="Read aloud"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ffe436] text-[#142582] shadow-[0_8px_18px_-6px_rgba(0,0,0,0.5)] ring-4 ring-[#f26a2e] transition hover:scale-105"
                >
                  <Volume2 className="h-7 w-7" />
                </button>
              ))}

            {/* Spread vs Single-Page Toggle */}
            <div className="inline-flex rounded-full bg-white/15 p-0.5 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => setViewMode("spread")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition ${
                  viewMode === "spread" ? "bg-[#f26a2e] text-white" : "text-white hover:bg-white/15"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                Open Book
              </button>
              <button
                type="button"
                onClick={() => setViewMode("single")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition ${
                  viewMode === "single" ? "bg-[#f26a2e] text-white" : "text-white hover:bg-white/15"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Single Page
              </button>
            </div>

            <button
              type="button"
              onClick={() => onShowOnAtlas(atlasStoryId)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#00a651] px-3.5 py-2 text-xs font-extrabold text-white hover:bg-[#008c45]"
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
                <div className="rounded-[1.6rem] border-4 border-[#142582] bg-[#142582] p-1.5 shadow-[0_20px_45px_-20px_rgba(20,37,130,0.45)]">
                  <div className="grid grid-cols-1 overflow-hidden rounded-2xl bg-[#fff9ec] md:grid-cols-2">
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
              <div className="rounded-2xl bg-[#eaf0ff] p-5">
                <div className="font-display text-xl font-bold text-[#142582]">
                  🎉 You Finished All 24 Pages of &ldquo;{getPublicBookTitle(pkg.bookNumber, pkg.title)}&rdquo;!
                </div>
                <p className="mt-1 text-sm text-[#2b3a73]">
                  Answer these 2 quick Story Trail questions to earn reading stars.
                </p>
              </div>

              {quizQuestions.map((q, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div key={q.question} className="rounded-2xl border-2 border-[#dbe4ff] bg-white p-4">
                    <div className="flex items-start gap-2 font-bold text-[#142582]">
                      <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#f26a2e]" />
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
                            className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-sm font-bold transition ${
                              picked && right
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                : picked && !right
                                  ? "border-amber-400 bg-amber-50 text-amber-900"
                                  : "border-[#dbe4ff] bg-[#f6f8ff] text-[#142582] hover:bg-[#eaf0ff]"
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
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#142582] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs hover:bg-[#0e1b63]"
                  >
                    Read Next 24-Page Book
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Turn Page Controls: smaller matching pills */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eaf0ff] pt-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={!showQuiz && currentPageNum === 1}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf0ff] px-4 py-2 text-sm font-extrabold text-[#142582] transition hover:bg-[#d6e2ff] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="text-center text-xs font-extrabold text-[#2b3a73]">
              {showQuiz
                ? "End-of-Book Story Quiz"
                : visiblePages.length === 2
                  ? `Pages ${visiblePages[0].pageNumber}–${visiblePages[1].pageNumber} of 24`
                  : `Page ${currentPageNum} of 24`}
              <span className="ml-2 hidden text-[11px] font-semibold text-[#5c6fa3] sm:inline">
                (Use ← → arrow keys to turn pages)
              </span>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={showQuiz}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#f26a2e] px-4 py-2 text-sm font-extrabold text-white transition hover:bg-[#dc551c] disabled:opacity-40"
            >
              {currentPageNum >= 24 && !showQuiz ? "Story Quiz" : "Turn Page"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Complete 24-Page Jump Strip */}
          <div className="mt-4 rounded-2xl border border-[#dbe4ff] bg-[#f6f8ff] p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold text-[#2b3a73]">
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
                    className={`flex h-7 w-7 items-center justify-center rounded-lg text-xs font-extrabold transition ${
                      active
                        ? "bg-[#142582] text-white shadow-xs"
                        : `${tone.badge} hover:opacity-80`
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
                className={`rounded-lg px-2.5 text-xs font-extrabold transition ${
                  showQuiz ? "bg-[#142582] text-white" : "bg-[#eaf0ff] text-[#142582] hover:bg-[#d6e2ff]"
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
        <div className="rounded-[1.75rem] bg-[#142582] p-5 text-white">
          <div className="text-xs font-extrabold tracking-wide text-[#ffe436] uppercase">
            Sight Words &amp; Phonics Helper
          </div>
          {activeWord ? (
            <div className="mt-3 rounded-2xl bg-white p-4 text-[#142582] shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold">{activeWord.word}</span>
                <button
                  type="button"
                  onClick={() => speakText(activeWord.word, { rate: 0.85 })}
                  className="rounded-full bg-[#eaf0ff] p-2 text-[#142582] hover:bg-[#d6e2ff]"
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
              <p className="mt-2 text-sm text-[#2b3a73]">{activeWord.meaning}</p>
              <p className="mt-2 rounded-xl bg-[#f6f8ff] p-2.5 text-xs italic text-[#2b3a73]">
                &ldquo;{activeWord.example}&rdquo;
              </p>
            </div>
          ) : (
            <p className="mt-2 text-xs text-white/90">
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
                    ? "bg-[#f26a2e] text-white"
                    : "bg-white/15 text-white hover:bg-white/25"
                }`}
              >
                🔊 {sw.word}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 rounded-[1.75rem] bg-white p-5 text-xs text-[#2b3a73] shadow-xs">
          <div className="font-extrabold tracking-wide text-[#142582] uppercase">
            Inside This 24-Page Book
          </div>
          <div>
            <strong className="text-[#142582]">Emotional Focus:</strong> {pkg.emotion.emotion}
          </div>
          <div>
            <strong className="text-[#142582]">Blue Bow Clue:</strong> {pkg.emotion.blueBowExpression}
          </div>
          <div>
            <strong className="text-[#142582]">Primary Landmark:</strong>{" "}
            {primaryLoc?.name ?? "Bennie's Cozy Cottage"}
          </div>
          <div>
            <strong className="text-[#142582]">Includes:</strong> 2 opening pages, 6-page Main
            Story, 2 Bennie&apos;s Paws Pages, 3 Mini Tales (9p), and 5 Whiskerly Woods Trail Map
            pages.
          </div>
        </div>
      </aside>
    </div>
  );
}
