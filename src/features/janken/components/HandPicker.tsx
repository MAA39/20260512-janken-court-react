import { HANDS, HAND_EMOJI, type Hand } from '../types'

type Props = {
  onPick: (hand: Hand) => void
}

export function HandPicker({ onPick }: Props) {
  return (
    <>
      <p className="text-xl text-(--color-accent) mb-2">じゃんけん…</p>
      <p className="text-gray-400 text-sm mb-8">あなたの手を選べ</p>
      <div className="flex gap-4 justify-center flex-wrap">
        {HANDS.map((hand) => (
          <button
            key={hand}
            onClick={() => onPick(hand)}
            className="w-36 h-36 bg-[#1a1a2e] border-2 border-(--color-panel-border) text-white rounded-xl flex flex-col items-center justify-center gap-2 transition-all hover:bg-[#2a2a4a] hover:border-(--color-accent) hover:-translate-y-1"
          >
            <span className="text-6xl">{HAND_EMOJI[hand]}</span>
            <span className="text-sm text-gray-300">{hand}</span>
          </button>
        ))}
      </div>
    </>
  )
}
