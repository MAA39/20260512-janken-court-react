import { HAND_EMOJI, type Hand } from '../types'

type Props = {
  playerHand: Hand
  opponentHand: Hand
}

export function Showdown({ playerHand, opponentHand }: Props) {
  return (
    <>
      <p className="text-xl text-(--color-accent) mb-2">ぽん！</p>
      <div className="flex justify-around items-center my-8">
        <div className="text-center flex-1">
          <div className="text-xs text-gray-500 mb-2">あなた</div>
          <div className="text-8xl">{HAND_EMOJI[playerHand]}</div>
        </div>
        <div className="text-2xl text-(--color-accent-warm) font-black">VS</div>
        <div className="text-center flex-1">
          <div className="text-xs text-gray-500 mb-2">黒崎</div>
          <div className="text-8xl">{HAND_EMOJI[opponentHand]}</div>
        </div>
      </div>
    </>
  )
}
