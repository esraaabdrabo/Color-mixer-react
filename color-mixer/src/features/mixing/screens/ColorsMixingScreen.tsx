import { useState } from "react";
import { BoardPreview } from "../components/BoardPreview.tsx";
import { GameBoardSliders } from "../components/GameBoardSliders.tsx";
import { Header } from "../components/Header.tsx";
import { RoundedButton } from "../components/RoundedButton.tsx";
import { RoundInfo } from "../components/RoundInfo.tsx";
import { Score } from "../components/Score.tsx";
import { RgbColor } from "../models/RgbColor.ts";

const TOTAL_ROUNDS = 5;
const MAX_TOTAL_SCORE = 10;
const MAX_ROUND_SCORE = MAX_TOTAL_SCORE / TOTAL_ROUNDS;
const startingMix = (): RgbColor => new RgbColor(0, 0, 0);

export function ColorsMixingScreen() {
  const [round, setRound] = useState<number>(1);
  const [score, setScore] = useState<number>(0);
  const [target, setTarget] = useState<RgbColor>(() => RgbColor.random());
  const [mix, setMix] = useState<RgbColor>(startingMix);

  const isGameOver = round > TOTAL_ROUNDS;

  function handleSubmit(): void {
    setScore((prev) => prev + (mix.matchScore(target) / 100) * MAX_ROUND_SCORE);
    setRound((prev) => prev + 1);
    setTarget(RgbColor.random());
    setMix(startingMix());
  }

  function handlePlayAgain(): void {
    setRound(1);
    setScore(0);
    setTarget(RgbColor.random());
    setMix(startingMix());
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col gap-6 p-6">
      <Header title="Color Mixer" />
      <div className="flex justify-between">
        <RoundInfo
          round={Math.min(round, TOTAL_ROUNDS)}
          totalRounds={TOTAL_ROUNDS}
        />
        <Score value={score} max={MAX_TOTAL_SCORE} />
      </div>

      {isGameOver ? (
        <>
          <p className="text-center text-lg font-semibold text-gray-900">
            Final score: {score.toFixed(1)} / {MAX_TOTAL_SCORE}
          </p>
          <RoundedButton onClick={handlePlayAgain}>Play again</RoundedButton>
        </>
      ) : (
        <>
          <BoardPreview
            targetColor={target.asRGBString()}
            mixedColor={mix.asRGBString()}
          />
          <GameBoardSliders color={mix} onChange={setMix} />
          <RoundedButton onClick={handleSubmit}>Submit</RoundedButton>
        </>
      )}
    </main>
  );
}
