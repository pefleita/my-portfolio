"use client";

import Link from "next/link";
import PageTitle from "@/components/ui/PageTitle";
import PageContainer from "@/components/layout/PageContainer";
import PokemonQuiz from "@/components/game/PokemonQuiz";
import { useTheme } from "@/context/ThemeContext";

export default function PokemonQuizPage() {
  const { isDarkMode } = useTheme();

  return (
    <PageContainer>
      <div className="container mx-auto px-4 max-w-3xl">
        <Link
          href="/game"
          className={`inline-block text-sm font-medium mb-2 transition-colors duration-300
            ${isDarkMode
              ? "text-[#58a6ff] hover:text-[#79c0ff]"
              : "text-[#0969da] hover:text-[#2075c7]"}`}
        >
          ← All games
        </Link>
      </div>
      <PageTitle title="Pokémon Quiz" />
      <PokemonQuiz />
    </PageContainer>
  );
}
