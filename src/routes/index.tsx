import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: TitleScreen,
});

const DIFFICULTIES = [
  { turns: 3, label: "3ターン", sub: "HARD — 言葉のみで仕留める" },
  { turns: 5, label: "5ターン", sub: "NORMAL — 推奨難易度" },
  { turns: 10, label: "10ターン", sub: "EASY — じっくり崩す" },
] as const;

function TitleScreen() {
  return (
    <section className="text-center py-16">
      <h1 className="text-5xl font-black bg-gradient-to-r from-(--color-accent) to-(--color-accent-warm) bg-clip-text text-transparent mb-3">
        逆転じゃんけん
      </h1>
      <p className="text-gray-400 mb-10 text-base">
        — 99連勝の絶対王者を、言葉で「負けたい」と思わせろ —
      </p>
      <div className="flex flex-col gap-3 max-w-xs mx-auto">
        {DIFFICULTIES.map(({ turns, label, sub }) => (
          <Link
            key={turns}
            to="/game"
            search={{ turns }}
            className="block px-4 py-4 bg-[#1f2447] border-2 border-[#3d4280] rounded text-white hover:bg-[#2a3266] hover:border-(--color-accent) transition-colors">
            <div>{label}</div>
            <div className="text-xs text-(--color-accent) mt-1">{sub}</div>
          </Link>
        ))}
      </div>
    </section>
  );
}
