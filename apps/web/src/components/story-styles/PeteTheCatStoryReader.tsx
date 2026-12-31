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

export function PeteTheCatStoryReader(props: StoryReaderViewProps) {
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
        {/* Pete the Cat signature bright solid-yellow Featured Book hero */}
        <section className="bg-[#ffe100] py-10 sm:py-12">
          <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
            <span className="block font-display text-xs font-extrabold tracking-widest text-[#009be8] uppercase">
              Featured 24-Page Storybook
            </span>

            <h1 className="mt-2 font-display text-3xl font-extrabold text-[#b84312] sm:text-4xl">
              {getPublicBookTitle(pkg.bookNumber, pkg.title)}
            </h1>

            <button
              type="button"
              onClick={() => handleSelectBook(pkg.bookNumber)}
              className="mx-auto mt-5 block w-full max-w-sm overflow-hidden rounded-md border-4 border-white shadow-xl transition hover:scale-[1.02]"
            >
              <img
                src={getBookCoverArt(pkg.bookNumber)}
                alt={`${getPublicBookTitle(pkg.bookNumber, pkg.title)} cover`}
                className="aspect-[4/3] w-full object-cover"
              />
            </button>

            <button
              type="button"
              onClick={() => handleSelectBook(pkg.bookNumber)}
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-[#00a8e8] px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#008bc2]"
            >
              <BookOpen className="h-4 w-4" />
              Read This Book
            </button>

            <div className="relative mx-auto mt-6 w-full max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#b84312]" />
              <input
                type="search"
                value={shelfSearch}
                onChange={(e) => setShelfSearch(e.target.value)}
                placeholder="Search all 250 books..."
                aria-label="Search all 250 books"
                className="w-full rounded-md border-2 border-[#b84312] bg-white py-2.5 pr-4 pl-10 text-sm font-bold text-[#5c3d1e] placeholder:text-[#a98a5e] focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Crisp-white centered "DISCOVER STORIES" section */}
        <section className="mx-auto max-w-6xl px-4 py-10 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-extrabold tracking-wide text-[#5aa81c] uppercase sm:text-4xl">
            Discover Stories
          </h2>
          <p className="mt-1.5 text-sm font-semibold text-[#5c4330]">
            Browse all 250 Bennie the Cat 24-page storybooks.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <button
              type="button"
              onClick={() => {
                setShelfSearch("");
                setShelfFilter("featured");
              }}
              className={`rounded-md px-4 py-1.5 text-xs font-extrabold uppercase transition ${
                !shelfSearch && shelfFilter === "featured"
                  ? "bg-[#1959b8] text-white"
                  : "bg-[#eef2fb] text-[#1959b8] hover:bg-[#dbe6fb]"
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
                className={`rounded-md px-4 py-1.5 text-xs font-extrabold uppercase transition ${
                  !shelfSearch && shelfFilter === vol.volumeNumber
                    ? "bg-[#1959b8] text-white"
                    : "bg-[#eef2fb] text-[#1959b8] hover:bg-[#dbe6fb]"
                }`}
                title={`Volume ${vol.volumeNumber}: ${vol.theme}`}
              >
                Vol. {vol.volumeNumber}
              </button>
            ))}
          </div>

          {shelfSearch.trim() && (
            <p className="mt-5 text-xs font-extrabold text-[#5c4330]">
              Showing {shelfBooks.length} matching {shelfBooks.length === 1 ? "book" : "books"}
            </p>
          )}

          <div className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-6">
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
                    className={`w-full overflow-hidden rounded-md border-4 bg-white shadow-md ${
                      active ? "border-[#00a8e8]" : "border-[#e8f4ff]"
                    }`}
                  >
                    <img
                      src={getBookCoverArt(b.bookNumber)}
                      alt={`${getPublicBookTitle(b.bookNumber, b.title)} cover`}
                      className="aspect-[4/3] w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <span className="mt-2.5 font-display text-sm font-extrabold text-[#1959b8] group-hover:text-[#f26a2e]">
                    {getPublicBookTitle(b.bookNumber, b.title)}
                  </span>
                </button>
              );
            })}
          </div>

          {shelfBooks.length === 0 && (
            <p className="mt-6 text-center text-xs font-extrabold text-[#5c4330]">
              No books matched &ldquo;{shelfSearch}&rdquo;. Try another title or theme!
            </p>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="page-fade grid gap-6 xl:grid-cols-[1fr_290px]">
      <div className="overflow-hidden rounded-md border-4 border-[#ffe100] bg-white shadow-sm">
        {/* Solid-yellow reader toolbar strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 bg-[#ffe100] px-4 py-4 sm:px-6">
          <div className="space-y-1">
            <button
              type="button"
              onClick={handleBackToShelf}
              className="inline-flex items-center gap-1 rounded-md bg-white px-3.5 py-1.5 text-xs font-extrabold text-[#b84312] transition hover:bg-[#fff6d6]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Books
            </button>
            <div className="text-xs font-extrabold tracking-wide text-[#009be8] uppercase">
              24-Page Illustrated Storybook · Volume {pkg.volumeNumber}: {pkg.volumeTheme}
            </div>
            <h2 className="font-display text-xl font-extrabold text-[#b84312] sm:text-2xl">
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
                  className="inline-flex items-center gap-1.5 rounded-md bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-700"
                >
                  <Square className="h-4 w-4 fill-current" />
                  Stop
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReadVisiblePages}
                  aria-label="Read aloud"
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#00a8e8] px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-[#008bc2]"
                >
                  <Volume2 className="h-4 w-4" />
                  Read Aloud
                </button>
              ))}

            {/* Spread vs Single-Page Toggle */}
            <div className="inline-flex rounded-md bg-white p-0.5 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => setViewMode("spread")}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 transition ${
                  viewMode === "spread" ? "bg-[#1959b8] text-white" : "text-[#b84312] hover:bg-[#fff6d6]"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                Open Book
              </button>
              <button
                type="button"
                onClick={() => setViewMode("single")}
                className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 transition ${
                  viewMode === "single" ? "bg-[#1959b8] text-white" : "text-[#b84312] hover:bg-[#fff6d6]"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Single Page
              </button>
            </div>

            <button
              type="button"
              onClick={() => onShowOnAtlas(atlasStoryId)}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#5aa81c] px-3.5 py-2.5 text-xs font-extrabold text-white shadow-sm hover:bg-[#498f13]"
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
                <div className="rounded-md border-4 border-[#ffe100] bg-[#ffe100] p-1.5 shadow-sm">
                  <div className="grid grid-cols-1 overflow-hidden rounded-md bg-white md:grid-cols-2">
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
              <div className="rounded-md bg-[#fff6d6] p-5 text-center">
                <div className="font-display text-xl font-extrabold text-[#b84312]">
                  🎉 You Finished All 24 Pages of &ldquo;{getPublicBookTitle(pkg.bookNumber, pkg.title)}&rdquo;!
                </div>
                <p className="mt-1 text-sm font-semibold text-[#5c3d1e]">
                  Answer these 2 quick Story Trail questions to earn reading stars.
                </p>
              </div>

              {quizQuestions.map((q, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div key={q.question} className="rounded-md border-2 border-[#ffe100] bg-white p-4">
                    <div className="flex items-start gap-2 font-extrabold text-[#b84312]">
                      <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#009be8]" />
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
                            className={`rounded-md border-2 px-3.5 py-2.5 text-left text-sm font-bold transition ${
                              picked && right
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                : picked && !right
                                  ? "border-amber-400 bg-amber-50 text-amber-900"
                                  : "border-[#fff0a8] bg-[#fffdf0] text-[#5c3d1e] hover:bg-[#fff6d6]"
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
                    className="inline-flex items-center gap-1.5 rounded-md bg-[#1959b8] px-5 py-2.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#134694]"
                  >
                    Read Next 24-Page Book
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Turn Page Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#fff0a8] pt-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={!showQuiz && currentPageNum === 1}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#fff6d6] px-4 py-2 text-sm font-extrabold text-[#b84312] transition hover:bg-[#ffecb0] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="text-center text-xs font-extrabold text-[#5c3d1e]">
              {showQuiz
                ? "End-of-Book Story Quiz"
                : visiblePages.length === 2
                  ? `Pages ${visiblePages[0].pageNumber}–${visiblePages[1].pageNumber} of 24`
                  : `Page ${currentPageNum} of 24`}
              <span className="ml-2 hidden text-[11px] font-semibold text-[#a98a5e] sm:inline">
                (Use ← → arrow keys to turn pages)
              </span>
            </div>

            <button
              type="button"
              onClick={goNext}
              disabled={showQuiz}
              className="inline-flex items-center gap-1.5 rounded-md bg-[#f26a2e] px-4 py-2 text-sm font-extrabold text-white transition hover:bg-[#dc551c] disabled:opacity-40"
            >
              {currentPageNum >= 24 && !showQuiz ? "Story Quiz" : "Turn Page"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Complete 24-Page Jump Strip */}
          <div className="mt-4 rounded-md border border-[#fff0a8] bg-[#fffdf0] p-3">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold text-[#5c3d1e]">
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
                      active ? "bg-[#1959b8] text-white" : `${tone.badge} hover:opacity-80`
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
                  showQuiz ? "bg-[#1959b8] text-white" : "bg-[#fff6d6] text-[#b84312] hover:bg-[#ffecb0]"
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
        <div className="rounded-md bg-[#ffe100] p-5">
          <div className="text-xs font-extrabold tracking-wide text-[#b84312] uppercase">
            Sight Words &amp; Phonics Helper
          </div>
          {activeWord ? (
            <div className="mt-3 rounded-md bg-white p-4 text-[#1959b8] shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold">{activeWord.word}</span>
                <button
                  type="button"
                  onClick={() => speakText(activeWord.word, { rate: 0.85 })}
                  className="rounded-md bg-[#eef2fb] p-2 text-[#1959b8] hover:bg-[#dbe6fb]"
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
              <p className="mt-2 text-sm text-[#5c3d1e]">{activeWord.meaning}</p>
              <p className="mt-2 rounded-md bg-[#fff6d6] p-2.5 text-xs italic text-[#5c3d1e]">
                &ldquo;{activeWord.example}&rdquo;
              </p>
            </div>
          ) : (
            <p className="mt-2 text-xs font-semibold text-[#5c3d1e]">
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
                className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                  activeWord?.word === sw.word
                    ? "bg-[#b84312] text-white"
                    : "bg-white text-[#b84312] hover:bg-[#fff6d6]"
                }`}
              >
                🔊 {sw.word}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 rounded-md border-4 border-[#ffe100] bg-white p-5 text-xs text-[#5c3d1e] shadow-xs">
          <div className="font-extrabold tracking-wide text-[#b84312] uppercase">
            Inside This 24-Page Book
          </div>
          <div>
            <strong className="text-[#b84312]">Emotional Focus:</strong> {pkg.emotion.emotion}
          </div>
          <div>
            <strong className="text-[#b84312]">Blue Bow Clue:</strong> {pkg.emotion.blueBowExpression}
          </div>
          <div>
            <strong className="text-[#b84312]">Primary Landmark:</strong>{" "}
            {primaryLoc?.name ?? "Bennie's Cozy Cottage"}
          </div>
          <div>
            <strong className="text-[#b84312]">Includes:</strong> 2 opening pages, 6-page Main
            Story, 2 Bennie&apos;s Paws Pages, 3 Mini Tales (9p), and 5 Whiskerly Woods Trail Map
            pages.
          </div>
        </div>
      </aside>
    </div>
  );
}
