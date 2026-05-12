type Props = {
  face: string
  name: string
  line: string
}

export function OpponentCard({ face, name, line }: Props) {
  return (
    <div className="bg-(--color-card-bg) border-2 border-(--color-card-border) rounded-lg p-5 mb-4 relative">
      <div className="text-6xl text-center mb-2">{face}</div>
      <div className="text-center text-pink-400 font-bold mb-4">{name}</div>
      <div className="bg-(--color-line-bg) p-4 border-l-4 border-(--color-accent) text-lg leading-relaxed min-h-[60px]">
        {line}
      </div>
    </div>
  )
}
