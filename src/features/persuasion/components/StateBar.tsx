import type { PsychAxis } from '../types'

const AXIS_LABEL: Record<PsychAxis, string> = {
  fight: '闘志 fight',
  guard: '警戒 guard',
  empathy: '共感 empathy',
  yield: '譲歩 yield',
}

const AXIS_GRADIENT: Record<PsychAxis, string> = {
  fight: 'from-(--color-fight-from) to-(--color-fight-to)',
  guard: 'from-(--color-guard-from) to-(--color-guard-to)',
  empathy: 'from-(--color-empathy-from) to-(--color-empathy-to)',
  yield: 'from-(--color-yield-from) to-(--color-yield-to)',
}

type Props = {
  axis: PsychAxis
  value: number
}

export function StateBar({ axis, value }: Props) {
  return (
    <div className="mb-2.5">
      <div className="flex justify-between text-sm mb-1">
        <span className="text-gray-300">{AXIS_LABEL[axis]}</span>
        <span className="text-(--color-accent) font-bold font-mono">{value}</span>
      </div>
      <div className="bg-[#0a0a1a] h-3.5 rounded-full overflow-hidden border border-[#2a2a4a]">
        <div
          className={`h-full rounded-md bg-gradient-to-r ${AXIS_GRADIENT[axis]} transition-[width] duration-700 ease-out`}
          style={{ width: `${value}%` }}
        />
      </div>
    </div>
  )
}
