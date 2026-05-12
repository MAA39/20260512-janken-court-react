import type { Hand, JankenResult } from '../../janken/types'
import type { PersuasionOutcomeKind } from '../../persuasion/types'

type Props = {
  outcome: PersuasionOutcomeKind
  jankenResult: JankenResult
  playerHand: Hand
  opponentHand: Hand
}

type Ending = {
  title: string
  variant: 'win' | 'lose'
  body: string
}

function decideEnding(outcome: PersuasionOutcomeKind, jankenResult: JankenResult): Ending {
  if (outcome === 'win' && jankenResult === 'win') {
    return {
      title: '🏆 逆転勝利！',
      variant: 'win',
      body: `黒崎は静かに目を閉じた。\n「…次は、俺が挑戦者だ」\n\n黒崎は意図的に負けの手を選んだ。\nあなたの言葉が、99連勝を止めた。\n\n説得の心理戦、完全勝利。`,
    }
  }
  if (outcome === 'win' && jankenResult === 'draw') {
    return {
      title: '🤝 心は通じた',
      variant: 'win',
      body: `黒崎は微笑んだ。\n「…奇遇だな。だが、これも縁か」\n\n説得は届いた。だが、じゃんけんはあいこ。\n黒崎の連勝は止まったが、あなたの勝利でもない。`,
    }
  }
  if (outcome === 'lose-guard') {
    return {
      title: '💀 拒絶された',
      variant: 'lose',
      body: `黒崎は無言だった。\n「もう、お前の言葉を聞く耳はない」\n\n言葉が届く前に、心が閉じてしまった。`,
    }
  }
  if (outcome === 'lose-turn' && jankenResult === 'win') {
    return {
      title: '🍀 棚ぼた勝利',
      variant: 'win',
      body: `「…運も実力のうち、か」\n\n説得は届かなかった。だが、じゃんけんでは勝てた。\n黒崎は素直に握手を求めてきた。`,
    }
  }
  if (outcome === 'lose-turn' && jankenResult === 'draw') {
    return {
      title: '↔️ あいこ',
      variant: 'lose',
      body: `「…仕切り直しだな。次があれば、もっと話そう」\n\n勝負はつかなかった。`,
    }
  }
  return {
    title: '⏱ 敗北',
    variant: 'lose',
    body: `黒崎は鋭く手を出した。\n「悪くない議論だった。だが、まだ俺を動かすには足りん」\n\nあと一歩、足りなかった。`,
  }
}

export function ResultMessage({ outcome, jankenResult, playerHand, opponentHand }: Props) {
  const ending = decideEnding(outcome, jankenResult)
  const titleClass =
    ending.variant === 'win'
      ? 'bg-gradient-to-r from-(--color-yield-from) to-(--color-yield-to) bg-clip-text text-transparent'
      : 'text-[#ff3366]'

  return (
    <>
      <h2 className={`text-4xl mb-4 ${titleClass}`}>{ending.title}</h2>
      <div className="bg-(--color-card-bg) rounded-lg p-5 my-6 max-w-md mx-auto leading-relaxed text-left whitespace-pre-line">
        あなたの<strong>{playerHand}</strong> vs 黒崎の<strong>{opponentHand}</strong>
        {'\n\n'}
        {ending.body}
      </div>
    </>
  )
}
