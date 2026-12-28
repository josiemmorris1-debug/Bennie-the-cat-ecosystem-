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
import { awardKidStar } from "../utils/kidRewards";

const BOOK_001_PAGE_ART: Record<number, string> = {
  1: "/art/bennie-lost-toy-cover.jpg",
  2: "/art/bennie-hello-friend.jpg",
  3: "/art/bennie-morning-joy.jpg",
  4: "/art/bennie-bedroom-search.jpg",
  5: "/art/bennie-big-feelings.jpg",
  6: "/art/bennie-garden-friends.jpg",
  7: "/art/bennie-woodland-tree-friends.jpg",
};

export const BOOK_001_LOST_TOY: StoryBook = {
  id: "book-001-lost-toy",
  bookNumber: 1,
  title: "Bennie and the Lost Toy",
  subtitle: "Featured Illustrated Book 001 · By Josie M. Morris",
  readingLevel: "Early Reader",
  phonicsFocus: "Long /o/ (bow, hope), /ar/ (sparkle), & feelings words",
  emotionalTheme: "Calm hope, asking for help, and being kind to yourself",
  coverColor: "#d86838",
  coverEmoji: "🧸",
  geography: {
    startingLocationId: "LOC-001",
    travelRouteTrails: ["Bluebell Way"],
    travelRoutePoints: [
      { x: 18, y: 42 },
      { x: 24, y: 44 },
    ],
    primaryLocationId: "LOC-001",
    interiorStoryAreas: ["Bennie's Sunny Bedroom", "Sunny Clover Garden"],
    meetingPoint: "Big Tree beside Bennie's Cozy Cottage",
    returnRouteDescription: "Back to Bennie's Cozy Cottage & Garden",
  },
  sightWords: [
    { word: "sparkle", phonics: "sp-ar-kle", meaning: "A bright little shine of light.", example: "Bennie's blue bow began to sparkle." },
    { word: "bear", phonics: "b-ear", meaning: "Bennie's favorite cuddly little bear toy.", example: "Bennie hugged Sparkle Bear tight." },
    { word: "bow", phonics: "b-ow", meaning: "Bennie's centered sparkly blue bow.", example: "Her blue bow glowed with calm hope." },
    { word: "calm", phonics: "c-alm", meaning: "Peaceful and steady inside.", example: "Being calm and kind helps feelings grow." },
    { word: "kind", phonics: "k-ind", meaning: "Caring and gentle toward yourself and friends.", example: "Sandy and Hazel were kind helpers." },
    { word: "garden", phonics: "g-ar-den", meaning: "A sunny place where flowers and clover grow.", example: "They searched the garden together." },
    { word: "hope", phonics: "h-o-pe", meaning: "Believing good things can happen.", example: "Asking for help brought her hope back." },
  ],
  pages: [
    {
      pageNumber: 1,
      title: "Bennie and the Lost Toy",
      illustrationEmoji: "🧸",
      illustrationCaption: "Book 001 Cover — When what's lost leads to what matters",
      focusWords: ["bow", "calm", "hope"],
      text: "Welcome to Book 001: Bennie and the Lost Toy by Josie M. Morris. Come along with Bennie and her sparkly blue bow as she discovers that asking for help brings calm hope.",
    },
    {
      pageNumber: 2,
      title: "Hello, Friend! I'm Bennie the Cat",
      illustrationEmoji: "🎀",
      illustrationCaption: "Bennie greets young readers in her sunny watercolor garden",
      focusWords: ["bow", "calm", "kind"],
      text: "Hello, friend! With my bow on tight and my heart intact, come along with me. Every story starts with a tricky problem, and being calm and kind helps feelings grow.",
    },
    {
      pageNumber: 3,
      title: "Sparkle Bear Is Missing!",
      interiorArea: "Bennie's Sunny Bedroom",
      illustrationEmoji: "☀️",
      illustrationCaption: "Bennie wakes up bright, then gasps when Sparkle Bear is gone",
      focusWords: ["sparkle", "bear"],
      text: "Bennie the Cat woke up feeling bright and stretched in the warm sun. Then she gasped — her favorite Sparkle Bear toy was no longer on her cozy bed!",
    },
    {
      pageNumber: 4,
      title: "Searching High and Low",
      interiorArea: "Bennie's Bedroom",
      illustrationEmoji: "🛏️",
      illustrationCaption: "Bennie looks under pillows, sheets, and by the sunny window",
      focusWords: ["sparkle", "bear"],
      text: "Bennie looked on the bed, under pillows and sheets, and peeked by the window. Where could Sparkle Bear be? she wondered with a worried sigh.",
    },
    {
      pageNumber: 5,
      title: "Big Feelings and a Drooping Bow",
      illustrationEmoji: "💙",
      illustrationCaption: "Bennie curls up feeling sad before remembering to ask for help",
      focusWords: ["bow"],
      text: "Oh no, Bennie whispered, feeling sad and blaming herself. She curled into a ball with her blue bow drooping down, until she took a gentle breath and asked her friends for help.",
    },
    {
      pageNumber: 6,
      title: "Sandy Finds Sparkle Bear!",
      interiorArea: "Sunny Clover Garden",
      illustrationEmoji: "🐶",
      illustrationCaption: "Sandy the Dog waves her paw high in the sunny garden!",
      focusWords: ["garden", "sparkle", "bear"],
      text: "They searched the garden and peeked behind the red swing. Then Sandy the Dog barked happily and waved her paw high — I found Sparkle Bear in the soft clover!",
    },
    {
      pageNumber: 7,
      title: "Calm Hope Under the Big Tree",
      illustrationEmoji: "🌳",
      illustrationCaption: "Bennie hugs Sparkle Bear with Hazel the Rabbit and Ollie the Owl",
      focusWords: ["sparkle", "bear", "kind", "hope", "bow"],
      text: "Bennie hugged Sparkle Bear tight beside Hazel the Rabbit and Ollie the Owl. She learned to be kind to herself, because asking for help brought her hope and her bow sparkle right back.",
    },
  ],
  comprehensionQuestions: [
    {
      question: "Which friend spotted Sparkle Bear in the sunny garden?",
      options: ["Sandy the Dog", "A sleepy dragon", "A pirate ship"],
      correctIndex: 0,
      hint: "Look back at Page 6 — Bennie's loyal girl dog friend waved her paw high!",
    },
    {
      question: "What helped Bennie's blue bow sparkle brightly again?",
      options: [
        "Hiding in her room all day",
        "Being kind to herself and asking friends for help",
        "Forgetting about Sparkle Bear",
      ],
      correctIndex: 1,
      hint: "Remember what Bennie learned under the big tree on Page 7!",
    },
  ],
};

const BOOK_002_PAGE_ART: Record<number, string> = {
  1: "/art/bennie-surprise-party.jpg",
  2: "/art/bennie-meadow-rainbow.jpg",
  3: "/art/bennie-rainbow-mural.jpg",
  4: "/art/bennie-rainbow-crayons.jpg",
  5: "/art/bennie-campfire-party.jpg",
  6: "/art/bennie-sparkle-bear-hug.jpg",
};

export const BOOK_002_SURPRISE_PARTY: StoryBook = {
  id: "book-002-surprise-party",
  bookNumber: 2,
  title: "Bennie and the Surprise Party",
  subtitle: "Featured Illustrated Book 002 · By Josie M. Morris",
  readingLevel: "Early Reader",
  phonicsFocus: "Long /a/ (rainbow, paint), /ar/ (party, star), & kindness words",
  emotionalTheme: "Joy, gratitude, teamwork, and celebrating friends",
  coverColor: "#3f9cd8",
  coverEmoji: "🎉",
  geography: {
    startingLocationId: "LOC-001",
    travelRouteTrails: ["Bluebell Way", "Sunbeam Path"],
    travelRoutePoints: [
      { x: 18, y: 42 },
      { x: 32, y: 36 },
      { x: 48, y: 46 },
    ],
    primaryLocationId: "LOC-016",
    interiorStoryAreas: ["Daisy Meadow", "Lantern Campfire Clearing"],
    meetingPoint: "LOC-016 Music House & Lantern Clearing",
    returnRouteDescription: "Back to Bennie's Cozy Cottage under firefly light",
  },
  sightWords: [
    { word: "party", phonics: "p-ar-ty", meaning: "A joyful gathering to celebrate a friend.", example: "Everyone planned a surprise party!" },
    { word: "rainbow", phonics: "r-ain-b-ow", meaning: "A colorful arch of light across the sky.", example: "Bennie painted a bright rainbow banner." },
    { word: "friend", phonics: "fr-ie-nd", meaning: "Someone who cares for you and shares kind moments.", example: "Every woodland friend helped decorate." },
    { word: "lantern", phonics: "l-an-tern", meaning: "A glowing lamp that lights the evening.", example: "Warm lanterns shone above the campfire." },
    { word: "star", phonics: "st-ar", meaning: "A bright twinkle in the sky or on top of a cupcake!", example: "Star cupcakes sparkled on the wooden table." },
    { word: "grateful", phonics: "gr-ate-ful", meaning: "Feeling thankful for kindness and love.", example: "Bennie's blue bow glowed with a grateful sparkle." },
  ],
  pages: [
    {
      pageNumber: 1,
      title: "Bennie and the Surprise Party",
      illustrationEmoji: "🎉",
      illustrationCaption: "Bennie and her woodland friends gather for a joyful celebration",
      focusWords: ["party", "friend"],
      text: "Welcome to Book 002: Bennie and the Surprise Party! Today in Whiskerly Woods, Bennie, her 4 siblings, and her animal friends are planning a warm celebration full of kindness.",
    },
    {
      pageNumber: 2,
      title: "A Walk Under the Meadow Rainbow",
      interiorArea: "Daisy Meadow",
      illustrationEmoji: "🌈",
      illustrationCaption: "Bennie strolls through daisies and bluebells beneath a watercolor rainbow",
      focusWords: ["rainbow", "friend"],
      text: "Bennie skipped across the daisy meadow beneath a bright watercolor rainbow. Her blue bow sparkled fast with excitement as she invited every friend along the trail.",
    },
    {
      pageNumber: 3,
      title: "Painting the Rainbow Banner",
      illustrationEmoji: "🎨",
      illustrationCaption: "Bennie paints cheerful watercolor stripes for the welcome sign",
      focusWords: ["rainbow", "party"],
      text: "Dip, swish, and swirl! Bennie painted a cheerful rainbow mural so every guest would feel welcome the moment they arrived at the party.",
    },
    {
      pageNumber: 4,
      title: "Handmade Cards With Crayons",
      illustrationEmoji: "🖍️",
      illustrationCaption: "Bennie and Sparkle Bear draw kind notes with bright crayons",
      focusWords: ["friend", "party"],
      text: "Next, Bennie and Sparkle Bear sat with bright crayons to write kind notes for Brucie, Bear, Phineas, Casper, and Sandy the Dog. Handmade gifts carry extra love!",
    },
    {
      pageNumber: 5,
      title: "Lanterns, Star Cupcakes & Campfire Songs",
      interiorArea: "Lantern Campfire Clearing",
      illustrationEmoji: "🧁",
      illustrationCaption: "Bennie shares star cupcakes by the lantern-lit campfire with friends",
      focusWords: ["lantern", "star", "party"],
      text: "When evening arrived, warm golden lanterns glowed above the clearing. Everyone cheered for star cupcakes, silly puppet laughs, and campfire songs together!",
    },
    {
      pageNumber: 6,
      title: "Grateful Hearts and a Glowing Blue Bow",
      illustrationEmoji: "💙",
      illustrationCaption: "Bennie hugs Sparkle Bear with a warm, grateful smile",
      focusWords: ["grateful", "friend"],
      text: "Bennie hugged Sparkle Bear close as fireflies danced overhead. Her sparkly blue bow shone with a gentle blue glow — she felt so grateful for every kind friend in Whiskerly Woods.",
    },
  ],
  comprehensionQuestions: [
    {
      question: "What did Bennie paint to welcome everyone to the surprise party?",
      options: ["A bright rainbow mural", "A snow fort", "A submarine"],
      correctIndex: 0,
      hint: "Look back at Page 3 — dip, swish, and swirl!",
    },
    {
      question: "How did Bennie feel at the end of the lantern campfire celebration?",
      options: ["Grumpy and bored", "Grateful and loved", "Sleepy before breakfast"],
      correctIndex: 1,
      hint: "Check Page 6 — her sparkly blue bow shone with a gentle blue glow!",
    },
  ],
};

const ALL_READ_ALONG_BOOKS: StoryBook[] = [
  BOOK_001_LOST_TOY,
  BOOK_002_SURPRISE_PARTY,
  ...STORIES,
];

interface StoryReaderProps {
  initialStoryId?: string | null;
  onShowOnAtlas: (storyId: string) => void;
}

export function StoryReader({ initialStoryId = null, onShowOnAtlas }: StoryReaderProps) {
  const [selectedBookId, setSelectedBookId] = useState<string>(
    initialStoryId ?? ALL_READ_ALONG_BOOKS[0].id
  );
  const [pageIdx, setPageIdx] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeWord, setActiveWord] = useState<SightWord | null>(null);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});

  const book: StoryBook =
    ALL_READ_ALONG_BOOKS.find((s) => s.id === selectedBookId) ?? ALL_READ_ALONG_BOOKS[0];
  const isQuizPage = pageIdx === book.pages.length;
  const currentPage = !isQuizPage ? book.pages[pageIdx] : null;
  const isBook001 = book.id === BOOK_001_LOST_TOY.id;
  const isBook002 = book.id === BOOK_002_SURPRISE_PARTY.id;
  const currentPageArt = currentPage
    ? isBook001
      ? BOOK_001_PAGE_ART[currentPage.pageNumber]
      : isBook002
        ? BOOK_002_PAGE_ART[currentPage.pageNumber]
        : undefined
    : undefined;

  useEffect(() => {
    if (initialStoryId && ALL_READ_ALONG_BOOKS.some((s) => s.id === initialStoryId)) {
      setSelectedBookId(initialStoryId);
      setPageIdx(0);
      setQuizAnswers({});
      setActiveWord(null);
    }
  }, [initialStoryId]);

  useEffect(() => {
    if (isBook001 && pageIdx >= 1) {
      awardKidStar("lost-toy-reader", 1);
    }
  }, [isBook001, pageIdx]);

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
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {ALL_READ_ALONG_BOOKS.map((s) => {
          const active = s.id === book.id;
          const isFeaturedIllustrated =
            s.id === BOOK_001_LOST_TOY.id || s.id === BOOK_002_SURPRISE_PARTY.id;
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
                  {isFeaturedIllustrated
                    ? `Illustrated Book 00${s.bookNumber}`
                    : s.readingLevel}
                </span>
              </div>
              <div className="mt-2 font-display text-base font-bold text-[#2b241d]">
                {isFeaturedIllustrated
                  ? `Book 00${s.bookNumber}: ${s.title}`
                  : `Read-Along ${s.bookNumber}: ${s.title}`}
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
              {currentPageArt ? (
                <div
                  className="overflow-hidden rounded-3xl border border-[#e3cba0] p-3 text-center shadow-xs"
                  style={{ backgroundColor: `${book.coverColor}14` }}
                >
                  <div className="art-plate overflow-hidden rounded-2xl bg-[#fff9ec]">
                    <img
                      src={currentPageArt}
                      alt={currentPage.illustrationCaption}
                      className="mx-auto max-h-80 w-full object-contain bg-[#fff9ec]"
                    />
                  </div>
                  <div className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-4 py-1 text-xs font-bold text-[#4f4337] shadow-2xs">
                    <span>{currentPage.illustrationEmoji}</span>
                    <span>
                      {currentPage.interiorArea
                        ? `Interior Area: ${currentPage.interiorArea} · `
                        : ""}
                      {currentPage.illustrationCaption}
                    </span>
                  </div>
                </div>
              ) : (
                <div
                  className="flex flex-col items-center justify-center rounded-3xl border border-[#e3cba0] p-8 text-center"
                  style={{ backgroundColor: `${book.coverColor}14` }}
                >
                  <div className="text-7xl">{currentPage.illustrationEmoji}</div>
                  <div className="mt-3 rounded-full bg-white/95 px-4 py-1 text-xs font-bold text-[#4f4337] shadow-2xs">
                    {currentPage.interiorArea ? `Interior Area: ${currentPage.interiorArea} · ` : ""}
                    {currentPage.illustrationCaption}
                  </div>
                </div>
              )}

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
