"use client";

import { useState } from "react";

// --- Data ---

type Personality = "Bold Adventurer" | "Sweet Enthusiast" | "Social Butterfly" | "Practical Pragmatist";

interface Answer {
  emoji: string;
  text: string;
  personality: Personality;
}

interface Question {
  question: string;
  answers: Answer[];
}

const questions: Question[] = [
  {
    question: "How do you start your morning?",
    answers: [
      { emoji: "🏋️", text: "Hit the gym before anything else", personality: "Bold Adventurer" },
      { emoji: "🌸", text: "Wake up slowly and enjoy the moment", personality: "Sweet Enthusiast" },
      { emoji: "📱", text: "Check my texts and see what's happening", personality: "Social Butterfly" },
      { emoji: "⏰", text: "Follow the same routine every day", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Your ideal weekend looks like:",
    answers: [
      { emoji: "🧗", text: "Trying a completely new outdoor activity", personality: "Bold Adventurer" },
      { emoji: "🛁", text: "A cozy day in with candles and baked goods", personality: "Sweet Enthusiast" },
      { emoji: "🎉", text: "Brunching with a big group of friends", personality: "Social Butterfly" },
      { emoji: "📋", text: "Getting chores done and planning the week", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "When do you change your coffee order?",
    answers: [
      { emoji: "🌍", text: "When I hear about a rare single-origin I haven't tried", personality: "Bold Adventurer" },
      { emoji: "🍂", text: "When a seasonal special hits the menu", personality: "Sweet Enthusiast" },
      { emoji: "👯", text: "When a friend recommends something new", personality: "Social Butterfly" },
      { emoji: "❌", text: "Never — I know exactly what I like", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Your perfect coffee shop has:",
    answers: [
      { emoji: "🗺️", text: "A rotating menu of exotic beans from around the world", personality: "Bold Adventurer" },
      { emoji: "🕯️", text: "Warm lighting, comfy chairs, and pastries", personality: "Sweet Enthusiast" },
      { emoji: "🔊", text: "A lively atmosphere with communal tables", personality: "Social Butterfly" },
      { emoji: "⚡", text: "Fast service and reliable Wi-Fi", personality: "Practical Pragmatist" },
    ],
  },
  {
    question: "Friends would describe you as:",
    answers: [
      { emoji: "🦁", text: "Fearless and spontaneous", personality: "Bold Adventurer" },
      { emoji: "🌷", text: "Warm and nurturing", personality: "Sweet Enthusiast" },
      { emoji: "🌟", text: "The life of the party", personality: "Social Butterfly" },
      { emoji: "🔧", text: "Dependable and no-nonsense", personality: "Practical Pragmatist" },
    ],
  },
];

interface PersonalityResult {
  emoji: string;
  tagline: string;
  coffee: string;
  coffeeDescription: string;
}

const results: Record<Personality, PersonalityResult> = {
  "Bold Adventurer": {
    emoji: "🦁",
    tagline: "You live for the thrill of the new — bold, daring, and always up for a challenge.",
    coffee: "Ethiopian Yirgacheffe (Single Origin)",
    coffeeDescription: "Bright, complex, and unlike anything you've had before. This rare single-origin bean is as adventurous as you are.",
  },
  "Sweet Enthusiast": {
    emoji: "🌷",
    tagline: "You find joy in the little things — comfort, warmth, and a touch of sweetness.",
    coffee: "Vanilla Latte with Oat Milk",
    coffeeDescription: "Smooth, sweet, and perfectly comforting. Every sip feels like a warm hug.",
  },
  "Social Butterfly": {
    emoji: "🌟",
    tagline: "Energy, connection, and good vibes — you make every room brighter.",
    coffee: "Iced Caramel Macchiato",
    coffeeDescription: "Bold enough to keep you going, sweet enough to match your infectious personality. Best enjoyed with friends.",
  },
  "Practical Pragmatist": {
    emoji: "🔧",
    tagline: "Reliable, focused, and always prepared — you get things done.",
    coffee: "Classic Americano",
    coffeeDescription: "Strong, straightforward, and gets the job done. No fuss, no frills — just pure, honest coffee.",
  },
};

// --- Scoring ---

function getWinningPersonality(answers: Personality[]): Personality {
  const counts: Record<string, number> = {};
  for (const p of answers) {
    counts[p] = (counts[p] || 0) + 1;
  }
  // Tie-break: whichever appeared first
  let winner = answers[0];
  let topCount = 0;
  for (const p of answers) {
    if (counts[p] > topCount) {
      topCount = counts[p];
      winner = p;
    }
  }
  return winner;
}

// --- Component ---

export default function Home() {
  const [screen, setScreen] = useState<"welcome" | "quiz" | "result">("welcome");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Personality[]>([]);

  function handleAnswer(personality: Personality) {
    const newAnswers = [...answers, personality];
    setAnswers(newAnswers);
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setScreen("result");
    }
  }

  function resetQuiz() {
    setScreen("welcome");
    setCurrentQuestion(0);
    setAnswers([]);
  }

  const winnerPersonality = answers.length === questions.length ? getWinningPersonality(answers) : null;
  const result = winnerPersonality ? results[winnerPersonality] : null;

  return (
    <div
      style={{ backgroundColor: "var(--cream-mid)" }}
      className="min-h-screen flex items-center justify-center px-4 py-12"
    >
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg overflow-hidden">

        {/* Welcome Screen */}
        {screen === "welcome" && (
          <div className="flex flex-col items-center text-center px-8 py-12 gap-6">
            <div className="text-6xl">☕</div>
            <h1
              style={{
                fontFamily: "var(--font-lora), Lora, serif",
                color: "var(--brown-deep)",
              }}
              className="text-3xl font-bold leading-tight"
            >
              What&apos;s Your Coffee Personality?
            </h1>
            <p style={{ color: "var(--brown-mid)" }} className="text-lg leading-relaxed max-w-sm">
              Answer 5 quick questions and we&apos;ll match you with the perfect Basecamp Coffee brew — just for you.
            </p>
            <button
              onClick={() => setScreen("quiz")}
              style={{ backgroundColor: "var(--gold)" }}
              className="mt-2 px-8 py-3 rounded-full text-white font-semibold text-lg transition-opacity hover:opacity-90 active:opacity-80"
            >
              Find My Coffee
            </button>
          </div>
        )}

        {/* Quiz Screen */}
        {screen === "quiz" && (
          <div className="flex flex-col px-8 py-10 gap-6">
            {/* Progress */}
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-sm" style={{ color: "var(--brown-mid)" }}>
                <span>Question {currentQuestion + 1} of {questions.length}</span>
                <span>{Math.round(((currentQuestion) / questions.length) * 100)}% done</span>
              </div>
              <div className="w-full h-2 rounded-full" style={{ backgroundColor: "var(--cream-dark)" }}>
                <div
                  className="h-2 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor: "var(--gold)",
                    width: `${(currentQuestion / questions.length) * 100}%`,
                  }}
                />
              </div>
            </div>

            {/* Question */}
            <h2
              style={{
                fontFamily: "var(--font-lora), Lora, serif",
                color: "var(--brown-deep)",
              }}
              className="text-xl font-semibold leading-snug"
            >
              {questions[currentQuestion].question}
            </h2>

            {/* Answers */}
            <div className="flex flex-col gap-3">
              {questions[currentQuestion].answers.map((answer) => (
                <button
                  key={answer.personality}
                  onClick={() => handleAnswer(answer.personality)}
                  style={{
                    borderColor: "var(--cream-dark)",
                    color: "var(--brown-deep)",
                  }}
                  className="flex items-center gap-3 w-full text-left px-4 py-3 rounded-xl border-2 bg-white transition-all hover:border-amber-400 hover:bg-amber-50 active:scale-[0.98]"
                >
                  <span className="text-2xl">{answer.emoji}</span>
                  <span className="text-base">{answer.text}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Result Screen */}
        {screen === "result" && result && winnerPersonality && (
          <div className="flex flex-col items-center text-center px-8 py-12 gap-6">
            <div className="text-6xl">{result.emoji}</div>
            <div>
              <p style={{ color: "var(--gold)" }} className="text-sm font-semibold uppercase tracking-widest mb-1">
                Your Coffee Personality
              </p>
              <h2
                style={{
                  fontFamily: "var(--font-lora), Lora, serif",
                  color: "var(--brown-deep)",
                }}
                className="text-3xl font-bold"
              >
                {winnerPersonality}
              </h2>
            </div>

            <p style={{ color: "var(--brown-mid)" }} className="text-base leading-relaxed max-w-sm">
              {result.tagline}
            </p>

            <div
              style={{ backgroundColor: "var(--cream)", borderColor: "var(--cream-dark)" }}
              className="w-full rounded-xl border p-5 text-left"
            >
              <p style={{ color: "var(--gold)" }} className="text-xs font-semibold uppercase tracking-widest mb-1">
                Your Perfect Brew
              </p>
              <p
                style={{
                  fontFamily: "var(--font-lora), Lora, serif",
                  color: "var(--brown-deep)",
                }}
                className="text-xl font-bold mb-2"
              >
                {result.coffee}
              </p>
              <p style={{ color: "var(--brown-mid)" }} className="text-sm leading-relaxed">
                {result.coffeeDescription}
              </p>
            </div>

            <button
              onClick={resetQuiz}
              style={{ borderColor: "var(--gold)", color: "var(--gold)" }}
              className="mt-2 px-8 py-3 rounded-full border-2 font-semibold text-base transition-all hover:bg-amber-50 active:opacity-80"
            >
              Take it again
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
