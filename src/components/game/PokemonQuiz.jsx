"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";
import {
  TOTAL_ROUNDS,
  BASE_SCORE,
  CONSOLATION_SCORE,
  SPEED_THRESHOLDS,
  GENERATION_OPTIONS,
  resolveGenerationRange,
  buildRoundChoices,
  formatMultilingual,
  typesLine,
  statBar,
  calculateTimeBonus,
  getPerformanceRating,
  titleCaseName,
} from "@/lib/pokemonQuiz";

function panelClass(isDark) {
  return `rounded-xl border-2 p-4 sm:p-5 transition-colors duration-300 ${
    isDark
      ? "border-[#586e75] bg-[#00212b]/80 text-[#93a1a1]"
      : "border-[#93a1a1] bg-[#eee8d5]/90 text-[#586e75]"
  }`;
}

function btnClass(isDark, primary) {
  if (primary) {
    return `px-4 py-2.5 rounded-lg font-semibold transition-colors duration-200 ${
      isDark
        ? "bg-[#268bd2] text-[#fdf6e3] hover:bg-[#2aa198]"
        : "bg-[#2075c7] text-white hover:bg-[#1861a8]"
    }`;
  }
  return `px-4 py-2.5 rounded-lg font-medium border-2 transition-colors duration-200 ${
    isDark
      ? "border-[#586e75] text-[#93a1a1] hover:border-[#93a1a1] hover:text-[#fdf6e3]"
      : "border-[#93a1a1] text-[#586e75] hover:border-[#586e75] hover:text-[#002b36]"
  }`;
}

export default function PokemonQuiz() {
  const { isDarkMode } = useTheme();
  const isDark = isDarkMode;

  const [phase, setPhase] = useState("intro");
  const [round, setRound] = useState(1);
  const [score, setScore] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [choices, setChoices] = useState([]);
  const [correctIndex, setCorrectIndex] = useState(0);
  const [revealed, setRevealed] = useState(null);
  const [generationId, setGenerationId] = useState("1");

  const roundStartRef = useRef(0);
  const activeRangeRef = useRef({ min: 1, max: 151 });

  const loadRound = useCallback(async () => {
    setLoading(true);
    setError(null);
    setRevealed(null);
    try {
      const { min, max } = activeRangeRef.current;
      const data = await buildRoundChoices(min, max);
      setChoices(data.choices);
      setCorrectIndex(data.correctIndex);
      roundStartRef.current = typeof performance !== "undefined" ? performance.now() : Date.now();
      setPhase("playing");
    } catch (e) {
      setError(e?.message || "Failed to load Pokémon. Try again.");
      setPhase("intro");
    } finally {
      setLoading(false);
    }
  }, []);

  const startGame = useCallback(async () => {
    setError(null);
    setLoading(true);
    try {
      const range = await resolveGenerationRange(generationId);
      activeRangeRef.current = { min: range.min, max: range.max };
      setScore(0);
      setRound(1);
      await loadRound();
    } catch (e) {
      setError(e?.message || "Failed to start. Check your connection.");
      setPhase("intro");
      setLoading(false);
    }
  }, [generationId, loadRound]);

  const pickAnswer = (index) => {
    if (phase !== "playing" || revealed !== null) return;
    const end =
      typeof performance !== "undefined" ? performance.now() : Date.now();
    const seconds = (end - roundStartRef.current) / 1000;
    const correct = index === correctIndex;
    const correctMon = choices[correctIndex];

    if (correct) {
      const { bonus, speedLabel } = calculateTimeBonus(seconds);
      const points = BASE_SCORE + bonus;
      setScore((s) => s + points);
      setRevealed({
        correct: true,
        pickedIndex: index,
        seconds,
        speedLabel,
        bonus,
        points,
        correctMon,
      });
    } else {
      setScore((s) => s + CONSOLATION_SCORE);
      setRevealed({
        correct: false,
        pickedIndex: index,
        seconds,
        correctMon,
        points: CONSOLATION_SCORE,
      });
    }
    setPhase("feedback");
  };

  const nextRound = () => {
    if (round >= TOTAL_ROUNDS) {
      setPhase("complete");
      return;
    }
    setRound((r) => r + 1);
    loadRound();
  };

  const rating =
    phase === "complete"
      ? getPerformanceRating(score, TOTAL_ROUNDS)
      : null;

  return (
    <div className="container mx-auto px-4 max-w-3xl pb-8">
      {phase === "intro" && (
        <div className={panelClass(isDark)}>
          <h3
            className={`text-lg font-bold mb-3 ${isDark ? "text-[#fdf6e3]" : "text-[#002b36]"}`}
          >
            Pokémon Quiz Challenge
          </h3>
          <ul className={`text-sm space-y-2 mb-4 text-left list-disc pl-5 ${isDark ? "text-[#93a1a1]" : "text-[#586e75]"}`}>
            <li>Guess random Pokémon from PokéAPI (pick a generation or full national dex).</li>
            <li>
              <strong className={isDark ? "text-[#eee8d5]" : "text-[#002b36]"}>Names:</strong> each option lists
              English, 日本語, and 中文 together—there is no separate “language mode” switch. Chinese comes from
              PokéAPI (Traditional first, then Simplified).
            </li>
            <li>
              Correct: {BASE_SCORE} pts + speed bonus (up to +
              {Math.max(...SPEED_THRESHOLDS.map((x) => x[1]))}).
            </li>
            <li>Wrong: {CONSOLATION_SCORE} consolation points.</li>
            <li>{TOTAL_ROUNDS} rounds — get the highest score you can.</li>
          </ul>
          <label
            className={`block text-left text-sm font-medium mb-1 ${isDark ? "text-[#eee8d5]" : "text-[#002b36]"}`}
            htmlFor="pokemon-quiz-generation"
          >
            Dex range
          </label>
          <select
            id="pokemon-quiz-generation"
            value={generationId}
            onChange={(e) => setGenerationId(e.target.value)}
            disabled={loading}
            className={`w-full max-w-md mb-6 rounded-lg border-2 px-3 py-2.5 text-sm transition-colors duration-300
              ${isDark
                ? "border-[#586e75] bg-[#002b36] text-[#eee8d5] focus:border-[#93a1a1] focus:outline-none"
                : "border-[#93a1a1] bg-[#fdf6e3] text-[#002b36] focus:border-[#586e75] focus:outline-none"}`}
          >
            {GENERATION_OPTIONS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>
          {error && (
            <p className="text-red-500 dark:text-red-400 text-sm mb-4">{error}</p>
          )}
          <button
            type="button"
            className={btnClass(isDark, true)}
            onClick={startGame}
            disabled={loading}
          >
            {loading ? "Loading…" : "Start"}
          </button>
        </div>
      )}

      {(phase === "playing" || phase === "feedback") && choices[correctIndex] && (
        <>
          <p
            className={`text-center text-sm mb-4 font-medium ${
              isDark ? "text-[#839496]" : "text-[#657b83]"
            }`}
          >
            Round {round} / {TOTAL_ROUNDS} · Score: {score}
          </p>

          <div className={`${panelClass(isDark)} mb-4`}>
            <h4 className={`font-semibold mb-3 ${isDark ? "text-[#eee8d5]" : "text-[#002b36]"}`}>
              Sprite
            </h4>
            <div className="flex justify-center pixelated">
              {choices[correctIndex].spriteUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={choices[correctIndex].spriteUrl}
                  alt="Pokémon sprite"
                  width={160}
                  height={160}
                  className="w-32 h-32 sm:w-40 sm:h-40 object-contain [image-rendering:pixelated]"
                />
              ) : (
                <span className="text-sm opacity-70">No sprite</span>
              )}
            </div>
          </div>

          <div className={`${panelClass(isDark)} mb-4`}>
            <h4 className={`font-semibold mb-3 ${isDark ? "text-[#eee8d5]" : "text-[#002b36]"}`}>
              Clues
            </h4>
            <p className="text-sm mb-2">{typesLine(choices[correctIndex].types)}</p>
            <p className="text-sm mb-2">
              Height: {choices[correctIndex].height / 10} m · Weight:{" "}
              {choices[correctIndex].weight / 10} kg
            </p>
            <p className="text-sm mb-3">
              Abilities:{" "}
              {choices[correctIndex].abilities.map((a) => titleCaseName(a)).join(", ")}
            </p>
            <div className="text-xs sm:text-sm font-mono space-y-1">
              {[
                ["hp", 255],
                ["attack", 190],
                ["defense", 230],
                ["speed", 180],
              ].map(([statKey, max]) => {
                const v = choices[correctIndex].stats[statKey] ?? 0;
                return (
                  <div key={statKey}>
                    {statKey.toUpperCase()}: {String(v).padStart(3, " ")}{" "}
                    {statBar(v, max)}
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`${panelClass(isDark)} mb-4`}>
            <h4 className={`font-semibold mb-4 ${isDark ? "text-[#eee8d5]" : "text-[#002b36]"}`}>
              Which Pokémon is this?
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {choices.map((c, i) => {
                const wrongPick =
                  phase === "feedback" &&
                  revealed &&
                  !revealed.correct &&
                  revealed.pickedIndex === i;
                const showCorrect =
                  phase === "feedback" && revealed && i === correctIndex;
                return (
                  <button
                    key={`${c.name}-${i}`}
                    type="button"
                    disabled={phase === "feedback"}
                    onClick={() => pickAnswer(i)}
                    className={`text-left rounded-lg border-2 px-3 py-2.5 text-sm transition-all ${
                      showCorrect
                        ? isDark
                          ? "border-green-500/80 bg-green-900/30"
                          : "border-green-600 bg-green-50"
                        : wrongPick
                          ? isDark
                            ? "border-red-500/70 bg-red-900/25"
                            : "border-red-500 bg-red-50"
                          : isDark
                            ? "border-[#586e75] hover:border-[#93a1a1]"
                            : "border-[#93a1a1] hover:border-[#586e75]"
                    } ${phase === "feedback" ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <span className="font-mono text-xs opacity-70 mr-2">[{i + 1}]</span>
                    <span className="font-medium">{titleCaseName(c.name)}</span>
                    <span className="block text-xs mt-1 opacity-90 pl-6">
                      {c.nameJa} · {c.nameZh}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {phase === "feedback" && revealed && (
            <div className={`${panelClass(isDark)} mb-4`}>
              {revealed.correct ? (
                <>
                  <p className={`font-bold text-lg mb-2 ${isDark ? "text-[#2aa198]" : "text-[#2075c7]"}`}>
                    Correct!
                  </p>
                  <p className="text-sm mb-3">
                    {formatMultilingual(
                      revealed.correctMon.name,
                      revealed.correctMon.nameJa,
                      revealed.correctMon.nameZh,
                    )}
                  </p>
                  <p className="text-sm mb-1">
                    Base +{BASE_SCORE} · Speed bonus +{revealed.bonus} (
                    {revealed.speedLabel} · {revealed.seconds.toFixed(1)}s)
                  </p>
                  <p className="text-sm font-semibold">Round total: +{revealed.points}</p>
                </>
              ) : (
                <>
                  <p className={`font-bold text-lg mb-2 ${isDark ? "text-[#cb4b16]" : "text-[#cb4b16]"}`}>
                    Wrong
                  </p>
                  <p className="text-sm mb-2">
                    Answer:{" "}
                    {formatMultilingual(
                      revealed.correctMon.name,
                      revealed.correctMon.nameJa,
                      revealed.correctMon.nameZh,
                    )}
                  </p>
                  <p className="text-sm">Consolation +{CONSOLATION_SCORE}</p>
                </>
              )}
              <div className="mt-4 flex flex-wrap gap-2">
                <button type="button" className={btnClass(isDark, true)} onClick={nextRound}>
                  {round >= TOTAL_ROUNDS ? "See results" : "Next round"}
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {phase === "complete" && rating && (
        <div className={panelClass(isDark)}>
          <h3 className={`text-xl font-bold mb-2 ${isDark ? "text-[#fdf6e3]" : "text-[#002b36]"}`}>
            Game complete
          </h3>
          <p className="text-lg font-semibold mb-1">Final score: {score}</p>
          <p className="text-sm mb-4 opacity-90">
            Average: {(score / TOTAL_ROUNDS).toFixed(1)} pts / round
          </p>
          <p className={`font-bold mb-1 ${isDark ? "text-[#2aa198]" : "text-[#2075c7]"}`}>
            {rating.title}
          </p>
          <p className="text-sm mb-6">{rating.msg}</p>
          <div className="flex flex-wrap gap-2">
            <button type="button" className={btnClass(isDark, true)} onClick={startGame}>
              Play again
            </button>
            <Link
              href="https://github.com/Rickyoung221/Pokemon-guest-quiz"
              target="_blank"
              rel="noopener noreferrer"
              className={btnClass(isDark, false)}
            >
              Original CLI repo
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
