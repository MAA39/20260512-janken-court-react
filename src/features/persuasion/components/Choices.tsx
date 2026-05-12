import type { Choice } from '../types'

type Props = {
  choices: readonly Choice[]
  onPick: (choice: Choice) => void
}

export function Choices({ choices, onPick }: Props) {
  return (
    <div className="flex flex-col gap-2">
      {choices.map((choice) => (
        <button
          key={choice.id}
          onClick={() => onPick(choice)}
          className="text-left px-4 py-3.5 bg-[#1a1a2e] border border-(--color-panel-border) text-white rounded transition-all hover:bg-[#2a2a4a] hover:border-(--color-accent) hover:translate-x-1"
        >
          {choice.text}
        </button>
      ))}
    </div>
  )
}
