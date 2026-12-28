import { useEffect, useState } from "react";
import { LOCATION_BY_ID, STORIES, type SightWord, type StoryBook } from "@bennie/canon";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  Square,
  Volume2,
} from "lucide-react";
import { speakText, stopSpeaking } from "../utils/speech";
import { playGentleTryAgain, playSuccessChime } from "../utils/audio";

interface StoryReaderProps {
  initialStoryId?: string | null;
  onShowOnAtlas: (storyId: string) => void;
}

const STORYBOOK_ART_PLATES = [
  "/art/bennie-hello-friend.jpg",
  "/art/bennie-bedroom-search.jpg",
  "/art/bennie-big-feelings.jpg",
  "/art/bennie-garden-friends.jpg",
  "/art/bennie-sparkle-bear-hug.jpg",
  "/art/bennie-woodland-tree-friends.jpg",
  "/art/bennie-meadow-rainbow.jpg",
  "/art/bennie-morning-joy.jpg",
  "/art/bennie-rainbow-mural.jpg",
  "/art/bennie-surprise-party.jpg",
];

export function StoryReader({ initialStoryId = null, onShowOnAtlas }: StoryReaderProps) {
  const [selectedBookId, setSelectedBookId] = useState<string>(
    initialStoryId ?? STORIES[0].id
  );
  const [pageIdx, setPageIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeWord, setActiveWord] = useState<SightWord | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const book: StoryBook =
    STORIES.find((s) => s.id === selectedBookId) ?? STORIES[0];
  const isQuizPage = pageIdx === book.pages.length;
  const currentPage = !isQuizPage ? book.pages[pageIdx] : null;

  useEffect(() => {
    if (initialStoryId && STORIES.some((s) => s.id === initialStoryId)) {
      setSelectedBookId(initialStoryId);
      setPageIdx(0);
      setQuizAnswers({});
      setActiveWord(null);
    }
  }, [initialStoryId]);

  useEffect(() => {
    return () => stopSpeaking();
  }, []);

  const handleSelectBook = (id: string) => {
    stopSpeaking();
    setIsSpeaking(false);
    setSelectedBookId(id);
    setPageIdx(0);
    setQuizAnswers({});
    setActiveWord(null);
  };

  const handleReadPage = () => {
    if (!currentPage) return;
    setIsSpeaking(true);
    speakText(`${currentPage.title}. ${currentPage.text}`, {
      rate: 0.88,
      onEnd: () => setIsSpeaking(false),
    });
  };

  const handleStop = () => {
    stopSpeaking();
    setIsSpeaking(false);
  };

  const handleWordClick = (sw: SightWord) => {
    setActiveWord(sw);
    speakText(`${sw.word}. ${sw.meaning}`, { rate: 0.9 });
  };

  const renderInteractiveText = (text: string) => {
    const wordMap = new Map(book.sightWords.map((w) => [w.word.toLowerCase(), w]));
    const tokens = text.split(/(\b[A-Za-z]+\b)/g);

    return tokens.map((token, idx) => {
      const match = wordMap.get(token.toLowerCase());
      if (!match) return <span key={idx}>{token}</span>;
      return (
        <button
          key={idx}
          type="button"
          onClick={() => handleWordClick(match)}
          className="mx-0.5 inline-block rounded-lg bg-amber-100 px-1.5 py-0.5 font-extrabold text-amber-900 underline decoration-amber-400 decoration-2 underline-offset-2 transition hover:bg-amber-200"
          title={`Click to hear "${match.word}" (${match.phonics})`}
        >
          {token}
        </button>
      );
    });
  };

  const primaryLoc = LOCATION_BY_ID[book.geography.primaryLocationId];

  return (
    <div className="space-y-6">
      {/* Book Shelf Selector */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {STORIES.map((s) => {
          const active = s.id === book.id;
          return (
            <button
              key={s.id}
              onClick={() => handleSelectBook(s.id)}
              className={`rounded-3xl border p-4 text-left transition ${
                active
                  ? "border-blue-500 bg-white ring-2 ring-blue-200 shadow-sm"
                  : "border-[#e8dcc8] bg-[#fffdf8] hover:border-[#cbb89d]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl">{s.coverEmoji}</span>
                <span className="rounded-full bg-[#f3eadb] px-2.5 py-0.5 text-[11px] font-bold text-[#5c5042]">
                  {s.readingLevel}
                </span>
              </div>
              <div className="mt-2 font-display text-base font-bold text-[#2b241d]">
                Read-Along {s.bookNumber}: {s.title}
              </div>
              <div className="mt-1 text-xs text-[#6b5d4d]">{s.phonicsFocus}</div>
            </button>
          );
        })}
      </div>

      {/* Active Storybook Reader */}
      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-6 shadow-sm">
          {/* Book Header Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efe4d2] pb-4">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wide text-blue-700">
                Read-Along {book.bookNumber} · {book.readingLevel} · {primaryLoc?.id} {primaryLoc?.name}
              </div>
              <h1 className="font-display text-2xl font-bold text-[#2b241d]">
                {book.title}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!isQuizPage && (
                isSpeaking ? (
                  <button
                    onClick={handleStop}
                    className="inline-flex items-center gap-1.5 rounded-full bg-rose-600 px-4 py-2 text-sm font-bold text-white shadow-xs hover:bg-rose-700"
                  >
                    <Square className="h-3.5 w-3.5 fill-current" />
                    Stop Reading
                  </button>
                ) : (
                  <button
                    onClick={handleReadPage}
                    className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-sm font-bold text-white shadow-xs hover:bg-blue-700"
                  >
                    <Volume2 className="h-4 w-4" />
                    Read Aloud
                  </button>
                )
              )}
              <button
                onClick={() => onShowOnAtlas(book.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
              >
                <Compass className="h-4 w-4" />
                Show Story on Map
              </button>
            </div>
          </div>

          {/* Page Content OR End-of-Book Quiz */}
          {currentPage ? (
            <div className="mt-6 space-y-6">
              {/* Storybook Illustration Card */}
              <div
                className="overflow-hidden rounded-3xl border border-[#e3cba0] p-3 text-center shadow-xs"
                style={{ backgroundColor: `${book.coverColor}14` }}
              >
                <div className="art-plate overflow-hidden rounded-2xl bg-[#fff9ec]">
                  <img
                    src={
                      STORYBOOK_ART_PLATES[
                        (STORIES.findIndex((s) => s.id === book.id) * 3 + pageIdx) %
                          STORYBOOK_ART_PLATES.length
                      ]
                    }
                    alt={currentPage.illustrationCaption}
                    className="mx-auto max-h-72 w-full object-cover"
                  />
                </div>
                <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1 text-xs font-bold text-[#4f4337] shadow-2xs">
                  <span>{currentPage.illustrationEmoji}</span>
                  <span>
                    {currentPage.interiorArea ? `Interior Area: ${currentPage.interiorArea} · ` : ""}
                    {currentPage.illustrationCaption}
                  </span>
                </div>
              </div>

              {/* Large Child-Friendly Story Text */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-xl font-bold text-[#2b241d]">
                    Page {currentPage.pageNumber}: {currentPage.title}
                  </h2>
                  <span className="text-xs font-semibold text-[#7c6b58]">
                    Tap highlighted words to sound them out!
                  </span>
                </div>
                <p className="text-xl leading-relaxed font-semibold text-[#2b241d] sm:text-2xl sm:leading-relaxed">
                  {renderInteractiveText(currentPage.text)}
                </p>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-5">
              <div className="rounded-2xl bg-emerald-50 p-4">
                <div className="font-display text-xl font-bold text-emerald-900">
                  🎉 Story Trail Quiz — {book.title}
                </div>
                <p className="text-sm text-emerald-800">
                  Answer these questions about Bennie&apos;s adventure and geography!
                </p>
              </div>

              {book.comprehensionQuestions.map((q, qIdx) => {
                const chosen = quizAnswers[qIdx];
                const isCorrect = chosen === q.correctIndex;
                return (
                  <div
                    key={q.question}
                    className="rounded-2xl border border-[#e8dcc8] bg-white p-4"
                  >
                    <div className="flex items-start gap-2 font-bold text-[#2b241d]">
                      <HelpCircle className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                      <span>{q.question}</span>
                    </div>
                    <div className="mt-3 grid gap-2">
                      {q.options.map((opt, oIdx) => {
                        const picked = chosen === oIdx;
                        const right = oIdx === q.correctIndex;
                        return (
                          <button
                            key={opt}
                            onClick={() => {
                              setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                              if (right) playSuccessChime();
                              else playGentleTryAgain();
                            }}
                            className={`rounded-xl border px-3.5 py-2.5 text-left text-sm font-bold transition ${
                              picked && right
                                ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                                : picked && !right
                                  ? "border-amber-400 bg-amber-50 text-amber-900"
                                  : "border-[#e5d8c3] bg-[#fdfaf3] text-[#3f352b] hover:bg-[#f3eadb]"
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
            </div>
          )}

          {/* Page Navigation Footer */}
          <div className="mt-8 flex items-center justify-between border-t border-[#efe4d2] pt-4">
            <button
              onClick={() => {
                handleStop();
                setPageIdx((p) => Math.max(0, p - 1));
              }}
              disabled={pageIdx === 0}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#d9cab3] bg-white px-4 py-2 text-sm font-bold text-[#4f4337] transition hover:bg-[#f3eadb] disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <div className="flex items-center gap-1.5">
              {book.pages.map((p, idx) => (
                <button
                  key={p.pageNumber}
                  onClick={() => {
                    handleStop();
                    setPageIdx(idx);
                  }}
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    idx === pageIdx ? "w-6 bg-blue-600" : "bg-[#d9cab3]"
                  }`}
                  aria-label={`Go to page ${p.pageNumber}`}
                />
              ))}
              <button
                onClick={() => {
                  handleStop();
                  setPageIdx(book.pages.length);
                }}
                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                  isQuizPage
                    ? "bg-emerald-600 text-white"
                    : "bg-[#f3eadb] text-[#5c5042]"
                }`}
              >
                Quiz
              </button>
            </div>

            <button
              onClick={() => {
                handleStop();
                setPageIdx((p) => Math.min(book.pages.length, p + 1));
              }}
              disabled={isQuizPage}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#2b241d] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#44392e] disabled:opacity-40"
            >
              {pageIdx === book.pages.length - 1 ? "Take Quiz" : "Next Page"}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Right Sidebar: Sight Word Helper & Book Metadata */}
        <div className="space-y-4">
          <div className="rounded-3xl border border-amber-200 bg-amber-50/70 p-5">
            <div className="text-xs font-extrabold uppercase tracking-wide text-amber-800">
              Sight Words &amp; Phonics Helper
            </div>
            {activeWord ? (
              <div className="mt-3 rounded-2xl bg-white p-4 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-display text-2xl font-bold text-[#2b241d]">
                    {activeWord.word}
                  </span>
                  <button
                    onClick={() => speakText(activeWord.word, { rate: 0.85 })}
                    className="rounded-full bg-amber-100 p-2 text-amber-800 hover:bg-amber-200"
                    aria-label="Hear word"
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-blue-700">
                  {activeWord.phonics}
                </div>
                <p className="mt-2 text-sm text-[#4f4337]">{activeWord.meaning}</p>
                <p className="mt-2 rounded-xl bg-[#fdf8ef] p-2.5 text-xs italic text-[#5c5042]">
                  &ldquo;{activeWord.example}&rdquo;
                </p>
              </div>
            ) : (
              <p className="mt-2 text-xs text-amber-900">
                Tap any highlighted word in the story—or pick one below—to hear it aloud and see how to sound it out!
              </p>
            )}

            <div className="mt-3 flex flex-wrap gap-1.5">
              {book.sightWords.map((sw) => (
                <button
                  key={sw.word}
                  onClick={() => handleWordClick(sw)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    activeWord?.word === sw.word
                      ? "bg-amber-600 text-white"
                      : "bg-white text-amber-900 hover:bg-amber-100"
                  }`}
                >
                  🔊 {sw.word}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[#e8dcc8] bg-[#fffdf8] p-5 text-xs space-y-2">
            <div className="font-extrabold uppercase tracking-wide text-[#7c6b58]">
              Book Learning Goals
            </div>
            <div>
              <strong>Phonics Focus:</strong> {book.phonicsFocus}
            </div>
            <div>
              <strong>Emotional Theme:</strong> {book.emotionalTheme}
            </div>
            <div>
              <strong>Meeting Point:</strong> ♥ {book.geography.meetingPoint}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
