async function getCompany(id) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/companies/${id}`,
    { cache: "no-store" }
  );
  return res.json();
}

export default async function CompanyPage({ params }) {
  const data = await getCompany(params.id);

  if (!data.company) {
    return <div className="p-10">Company not found</div>;
  }

  return (
    <div className="p-10 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-4">
        {data.company.name}
      </h1>

      <div className="mb-6">
        <div>
          Momentum score: {data.scores?.momentum_score || 0}
        </div>
        <div>
          Stability score: {data.scores?.stability_score || 0}
        </div>
      </div>

      <h2 className="text-xl font-semibold mb-2">
        Snapshot History
      </h2>

      <div className="space-y-3">
        {data.snapshots.map((s) => (
          <div key={s.id} className="border p-3">
            <div className="text-sm text-gray-500">
              {new Date(s.scraped_at).toLocaleString()}
            </div>
            <div>{s.description}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
