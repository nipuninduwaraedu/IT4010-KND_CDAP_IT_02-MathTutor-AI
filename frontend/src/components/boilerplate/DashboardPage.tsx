import React from "react";

export interface PlaceholderCardData {
  title: string;
  description: string;
}

interface DashboardPageProps {
  title: string;
  description: string;
  cards: PlaceholderCardData[];
}

// Shared dashboard shell: title, short description, and placeholder cards.
// Cards hold no data. Owners replace them with real content.
export default function DashboardPage({ title, description, cards }: DashboardPageProps) {
  return (
    <section>
      <h1 className="text-2xl font-bold text-slate-900">{title}</h1>
      <p className="mt-1 text-sm text-slate-600">{description}</p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div key={card.title} className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-base font-semibold text-slate-900">{card.title}</h2>
            <p className="mt-2 text-sm text-slate-600">{card.description}</p>
            <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-400">Placeholder</p>
          </div>
        ))}
      </div>
    </section>
  );
}
