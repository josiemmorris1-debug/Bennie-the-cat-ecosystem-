import { BOOK_VOLUMES } from "@bennie/canon";
import {
  ArrowLeft,
  ArrowRight,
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

export function BlueyStoryReader(props: StoryReaderViewProps) {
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
        {/* Full-bleed Whiskerly Woods banner with floating tilted white "Browse Books" card */}
        <section className="relative overflow-hidden rounded-[2rem] min-h-[360px]">
          <img
            src="/art/bennie-meadow-rainbow.jpg"
            alt="Whiskerly Woods rainbow meadow with Bennie the Cat"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1c4b7a]/55 via-[#1c4b7a]/20 to-transparent" />

          <div className="relative flex min-h-[360px] items-center px-4 py-10 sm:px-8">
            <div className="max-w-md -rotate-1 rounded-[2rem] bg-white/97 p-6 shadow-[0_24px_50px_-18px_rgba(18,52,86,0.45)] sm:p-8">
              <p className="text-xs font-extrabold tracking-widest text-[#3b5978] uppercase">
                Whiskerly Woods Library
              </p>
              <h1 className="mt-1 font-display text-3xl font-extrabold tracking-tight text-[#2f96eb] sm:text-4xl">
                Browse Books
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-[#3d4f63]">
                Pick any of the 250 illustrated storybooks below — every one has 24 pages to
                explore with Bennie and her friends.
              </p>

              <div className="relative mt-4">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#5c7a9a]" />
                <input
                  type="search"
                  value={shelfSearch}
                  onChange={(e) => setShelfSearch(e.target.value)}
                  placeholder="Search all 250 books..."
                  aria-label="Search all 250 books"
                  className="w-full rounded-full border border-[#cfe3f7] bg-[#f3f9ff] py-2.5 pr-4 pl-9 text-sm font-semibold text-[#22354d] placeholder:text-[#7693b3] focus:border-[#2f96eb] focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Volume filter pill row */}
        <div className="flex flex-wrap gap-2 rounded-3xl bg-white p-4 shadow-xs">
          <button
            type="button"
            onClick={() => {
              setShelfSearch("");
              setShelfFilter("featured");
            }}
            className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
              !shelfSearch && shelfFilter === "featured"
                ? "bg-[#2f96eb] text-white shadow-xs"
                : "bg-[#eaf6ff] text-[#22354d] hover:bg-[#dcf0ff]"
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
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
                !shelfSearch && shelfFilter === vol.volumeNumber
                  ? "bg-[#2f96eb] text-white shadow-xs"
                  : "bg-[#eaf6ff] text-[#22354d] hover:bg-[#dcf0ff]"
              }`}
              title={`Volume ${vol.volumeNumber}: ${vol.theme}`}
            >
              Vol. {vol.volumeNumber}
            </button>
          ))}
        </div>

        {/* Book Grid */}
        <section className="rounded-3xl bg-white p-5 shadow-xs sm:p-6">
          {shelfSearch.trim() && (
            <p className="mb-3 text-xs font-bold text-[#3d4f63]">
              Showing {shelfBooks.length} matching {shelfBooks.length === 1 ? "book" : "books"}
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {shelfBooks.map((b) => {
              const active = b.bookNumber === selectedBookNum;
              const coverImg = getBookCoverArt(b.bookNumber);
              return (
                <button
                  key={b.bookNumber}
                  type="button"
                  onClick={() => handleSelectBook(b.bookNumber)}
                  className={`group flex flex-col overflow-hidden rounded-2xl border p-2.5 text-left transition ${
                    active
                      ? "border-[#2f96eb] bg-[#f4faff] ring-2 ring-[#bae0ff] shadow-sm"
                      : "border-[#e1eefb] bg-white hover:-translate-y-0.5 hover:shadow-xs"
                  }`}
                >
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#eaf6ff] shadow-inner">
                    <img
                      src={coverImg}
                      alt={`${getPublicBookTitle(b.bookNumber, b.title)} cover`}
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                    <span className="absolute right-1.5 bottom-1.5 rounded-full bg-[#22354d]/85 px-2 py-0.5 text-[10px] font-extrabold text-white">
                      24 Pages
                    </span>
                  </div>
                  <div className="mt-2 line-clamp-2 font-display text-xs leading-snug font-bold text-[#22354d]">
                    {getPublicBookTitle(b.bookNumber, b.title)}
                  </div>
                  <div className="mt-0.5 line-clamp-1 text-[10px] font-semibold text-[#5c7a9a]">
                    {b.theme}
                  </div>
                </button>
              );
            })}
          </div>
          {shelfBooks.length === 0 && (
            <p className="mt-4 text-center text-xs font-semibold text-[#5c7a9a]">
              No books matched &ldquo;{shelfSearch}&rdquo;. Try another title or theme!
            </p>
          )}
        </section>
      </div>
    );
  }

  return (
    <div className="page-fade grid gap-6 xl:grid-cols-[1fr_290px]">
      <div className="rounded-[2rem] border border-[#cfe3f7] bg-white p-4 shadow-sm sm:p-6">
        {/* Reader Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#eaf6ff] pb-4">
          <div className="space-y-1">
            <button
              type="button"
              onClick={handleBackToShelf}
              className="inline-flex items-center gap-1 rounded-full bg-[#eaf6ff] px-3.5 py-1.5 text-xs font-extrabold text-[#2f96eb] transition hover:bg-[#dcf0ff]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to All Books
            </button>
            <div className="text-xs font-extrabold uppercase tracking-wide text-[#2f96eb]">
              24-Page Illustrated Storybook · Volume {pkg.volumeNumber}: {pkg.volumeTheme}
            </div>
            <h2 className="font-display text-xl font-bold text-[#22354d] sm:text-2xl">
              {getPublicBookTitle(pkg.bookNumber, pkg.title)}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Spread vs Single-Page Toggle */}
            <div className="inline-flex rounded-full bg-[#eaf6ff] p-0.5 text-xs font-extrabold">
              <button
                type="button"
                onClick={() => setViewMode("spread")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition ${
                  viewMode === "spread"
                    ? "bg-[#2f96eb] text-white"
                    : "text-[#22354d] hover:bg-[#dcf0ff]"
                }`}
              >
                <Columns2 className="h-3.5 w-3.5" />
                Open Book
              </button>
              <button
                type="button"
                onClick={() => setViewMode("single")}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 transition ${
                  viewMode === "single"
                    ? "bg-[#2f96eb] text-white"
                    : "text-[#22354d] hover:bg-[#dcf0ff]"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                Single Page
              </button>
            </div>

            {!showQuiz &&
              (isSpeaking ? (
                <button
                  type="button"
                  onClick={handleStop}
                  className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-rose-700"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop Reading
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReadVisiblePages}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2f96eb] px-4 py-2 text-xs font-extrabold text-white shadow-xs hover:bg-[#1e7fd1]"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  Read Aloud
                </button>
              ))}

            <button
              type="button"
              onClick={() => onShowOnAtlas(atlasStoryId)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#ffe46b] px-3.5 py-2 text-xs font-extrabold text-[#22354d] hover:bg-[#ffd633]"
            >
              <Compass className="h-3.5 w-3.5" />
              View on Atlas
            </button>
          </div>
        </div>

        {/* Book Stage: Open 2-Page Spread, Single Page, OR End-of-Book Quiz */}
        {!showQuiz ? (
          <div className="mt-5">
            {viewMode === "spread" && visiblePages.length === 2 ? (
              <div className="rounded-[1.6rem] border-4 border-[#2f96eb] bg-[#22354d] p-1.5 shadow-[0_20px_45px_-20px_rgba(34,53,77,0.45)]">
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
          <div className="mt-6 space-y-5">
            <div className="rounded-2xl bg-[#eaf6ff] p-5">
              <div className="font-display text-xl font-bold text-[#22354d]">
                🎉 You Finished All 24 Pages of &ldquo;{getPublicBookTitle(pkg.bookNumber, pkg.title)}&rdquo;!
              </div>
              <p className="mt-1 text-sm text-[#3d4f63]">
                Answer these 2 quick Story Trail questions to earn reading stars.
              </p>
            </div>

            {quizQuestions.map((q, qIdx) => {
              const chosen = quizAnswers[qIdx];
              const isCorrect = chosen === q.correctIndex;
              return (
                <div key={q.question} className="rounded-2xl border border-[#cfe3f7] bg-white p-4">
                  <div className="flex items-start gap-2 font-bold text-[#22354d]">
                    <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#2f96eb]" />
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
                          className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-bold transition ${
                            picked && right
                              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                              : picked && !right
                                ? "border-amber-400 bg-amber-50 text-amber-900"
                                : "border-[#e1eefb] bg-[#f8fbff] text-[#22354d] hover:bg-[#eaf6ff]"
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
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#2f96eb] px-5 py-2.5 text-sm font-extrabold text-white shadow-xs hover:bg-[#1e7fd1]"
                >
                  Read Next 24-Page Book
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* Turn Page Controls */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#eaf6ff] pt-4">
          <button
            type="button"
            onClick={goPrev}
            disabled={!showQuiz && currentPageNum === 1}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#eaf6ff] px-4 py-2 text-sm font-extrabold text-[#22354d] transition hover:bg-[#dcf0ff] disabled:opacity-40"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous
          </button>

          <div className="text-center text-xs font-extrabold text-[#3d4f63]">
            {showQuiz
              ? "End-of-Book Story Quiz"
              : visiblePages.length === 2
                ? `Pages ${visiblePages[0].pageNumber}–${visiblePages[1].pageNumber} of 24`
                : `Page ${currentPageNum} of 24`}
            <span className="ml-2 hidden text-[11px] font-semibold text-[#5c7a9a] sm:inline">
              (Use ← → arrow keys to turn pages)
            </span>
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={showQuiz}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#2f96eb] px-4 py-2 text-sm font-extrabold text-white transition hover:bg-[#1e7fd1] disabled:opacity-40"
          >
            {currentPageNum >= 24 && !showQuiz ? "Story Quiz" : "Turn Page"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        {/* Complete 24-Page Jump Strip */}
        <div className="mt-4 rounded-2xl border border-[#cfe3f7] bg-[#f3f9ff] p-3">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-extrabold text-[#3d4f63]">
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
                      ? "bg-[#2f96eb] text-white shadow-xs"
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
                showQuiz ? "bg-[#22354d] text-white" : "bg-[#eaf6ff] text-[#2f96eb] hover:bg-[#dcf0ff]"
              }`}
            >
              Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Right Sidebar: Sight Word Helper & Book Learning Goals */}
      <aside className="space-y-4">
        <div className="rounded-[1.75rem] bg-[#eaf6ff] p-5">
          <div className="text-xs font-extrabold uppercase tracking-wide text-[#2f96eb]">
            Sight Words &amp; Phonics Helper
          </div>
          {activeWord ? (
            <div className="mt-3 rounded-2xl bg-white p-4 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl font-bold text-[#22354d]">
                  {activeWord.word}
                </span>
                <button
                  type="button"
                  onClick={() => speakText(activeWord.word, { rate: 0.85 })}
                  className="rounded-full bg-[#eaf6ff] p-2 text-[#2f96eb] hover:bg-[#dcf0ff]"
                  aria-label="Hear word"
                >
                  <Volume2 className="h-4 w-4" />
                </button>
              </div>
              {activeWord.phonics && (
                <div className="mt-1 font-mono text-sm font-bold text-[#2f96eb]">
                  {activeWord.phonics}
                </div>
              )}
              <p className="mt-2 text-sm text-[#3d4f63]">{activeWord.meaning}</p>
              <p className="mt-2 rounded-xl bg-[#f3f9ff] p-2.5 text-xs italic text-[#3d4f63]">
                &ldquo;{activeWord.example}&rdquo;
              </p>
            </div>
          ) : (
            <p className="mt-2 text-xs text-[#22354d]">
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
                    ? "bg-[#2f96eb] text-white"
                    : "bg-white text-[#22354d] hover:bg-[#dcf0ff]"
                }`}
              >
                🔊 {sw.word}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2.5 rounded-[1.75rem] bg-white p-5 text-xs text-[#3d4f63] shadow-xs">
          <div className="font-extrabold uppercase tracking-wide text-[#2f96eb]">
            Inside This 24-Page Book
          </div>
          <div>
            <strong className="text-[#22354d]">Emotional Focus:</strong> {pkg.emotion.emotion}
          </div>
          <div>
            <strong className="text-[#22354d]">Blue Bow Clue:</strong> {pkg.emotion.blueBowExpression}
          </div>
          <div>
            <strong className="text-[#22354d]">Primary Landmark:</strong>{" "}
            {primaryLoc?.name ?? "Bennie's Cozy Cottage"}
          </div>
          <div>
            <strong className="text-[#22354d]">Includes:</strong> 2 opening pages, 6-page Main
            Story, 2 Bennie&apos;s Paws Pages, 3 Mini Tales (9p), and 5 Whiskerly Woods Trail Map
            pages.
          </div>
        </div>
      </aside>
    </div>
  );
}
