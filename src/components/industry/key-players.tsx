export function KeyPlayers({ players }: { players: readonly string[] }) {
  return (
    <div className="border border-primary p-4 h-full">
      <ul className="space-y-2">
        {players.map((player) => (
          <li key={player} className="text-foreground/90">{player}</li>
        ))}
      </ul>
    </div>
  );
}
