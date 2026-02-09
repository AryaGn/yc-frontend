"use client";
import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const search = async () => {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/api/search?q=${query}`
    );
    const data = await res.json();
    setResults(data);
  };

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        YC Company Explorer
      </h1>

      <div className="flex gap-2 mb-6">
        <input
          className="border p-2 flex-1"
          placeholder="Search companies..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button
          onClick={search}
          className="bg-black text-white px-4"
        >
          Search
        </button>
      </div>

      <div className="space-y-4">
        {results.map((c) => (
          <a
            key={c.id}
            href={`/company/${c.id}`}
            className="block border p-4 hover:bg-gray-50"
          >
            <div className="font-semibold">{c.name}</div>
            <div className="text-sm text-gray-600">
              Momentum score: {c.momentum_score}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
