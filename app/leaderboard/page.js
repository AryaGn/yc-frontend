async function getLeaderboard() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/leaderboard`,
    { cache: "no-store" }
  );
  return res.json();
}

export default async function LeaderboardPage() {
  const data = await getLeaderboard();

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Leaderboard
      </h1>

      <h2 className="text-xl font-semibold mb-2">
        Top Momentum
      </h2>
      <ul className="mb-6">
        {data.top_momentum.map((c) => (
          <li key={c.id}>
            {c.name} — {c.momentum_score}
          </li>
        ))}
      </ul>

      <h2 className="text-xl font-semibold mb-2">
        Most Stable
      </h2>
      <ul>
        {data.most_stable.map((c) => (
          <li key={c.id}>
            {c.name} — {c.stability_score}
          </li>
        ))}
      </ul>
    </div>
  );
}
