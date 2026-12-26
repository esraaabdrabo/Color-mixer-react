type RoundInfoProps = {
  round: number;
  totalRounds: number;
};

export function RoundInfo({ round, totalRounds }: RoundInfoProps) {
  return (
    <p className="text-sm font-medium text-gray-600">
      Round {round} / {totalRounds}
    </p>
  );
}
