type Props = {
  turnsLeft: number
}

export function Meta({ turnsLeft }: Props) {
  return (
    <div className="flex justify-between text-sm text-gray-500 mb-4 px-1">
      <span>
        残りターン: <strong className="text-(--color-accent)">{turnsLeft}</strong>
      </span>
      <span>勝利: 譲歩≥70 & 共感≥50 / 敗北: 警戒≥95</span>
    </div>
  )
}
