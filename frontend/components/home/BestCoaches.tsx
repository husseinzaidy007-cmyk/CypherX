'use client';

const coaches = [
  { rank: 1, name: 'Carlo Ancelotti', formation: '4-3-3', wins: 2847, image: '👨‍💼' },
  { rank: 2, name: 'Pep Guardiola', formation: '4-1-4-1', wins: 2756, image: '👨‍💼' },
  { rank: 3, name: 'Luis Enrique', formation: '3-5-2', wins: 2641, image: '👨‍💼' },
  { rank: 4, name: 'Jose Mourinho', formation: '4-2-3-1', wins: 2534, image: '👨‍💼' },
  { rank: 5, name: 'Tuchel', formation: '3-4-2-1', wins: 2421, image: '👨‍💼' },
  { rank: 6, name: 'Klopp', formation: '4-3-3', wins: 2318, image: '👨‍💼' },
];

export default function BestCoaches() {
  return (
    <section className="py-20 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Best Coaches & Formations</h2>
        <p className="text-slate-400 text-lg">Learn from the top strategies in the community</p>
      </div>

      <div className="space-y-3">
        {coaches.map((coach) => (
          <div
            key={coach.rank}
            className="card p-4 flex items-center justify-between hover:border-primary-500 transition group cursor-pointer"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="text-3xl font-bold text-gold w-10 text-center">
                {coach.rank}
              </div>
              <div className="text-3xl">{coach.image}</div>
              <div className="flex-1">
                <h3 className="font-bold text-lg group-hover:text-primary-400 transition">
                  {coach.name}
                </h3>
                <p className="text-slate-400 text-sm">Formation: {coach.formation}</p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary-400">{coach.wins}</div>
              <p className="text-slate-500 text-sm">wins</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
