import type { Choice } from '../types'

export const choicePool: Choice[] = [
  { id: 1, text: '「あんた、勝つこと以外に何が残ってる？」', effect: { fight: -10, empathy: +15, guard: +5 }, reaction: '…くだらん質問だ。だが、なぜそれを聞く？' },
  { id: 2, text: '「俺は本気で、あんたみたいな強さに憧れてる」', effect: { guard: -10, empathy: +20, fight: -5 }, reaction: '…皮肉でなく、か。少し、座れ。' },
  { id: 3, text: '「あんたが負けたら、何が変わると思う？」', effect: { fight: -15, yield: +10, empathy: +5 }, reaction: '…考えたこともなかった。' },
  { id: 4, text: '「99連勝、しんどないか？」', effect: { guard: -5, empathy: +25, fight: -10 }, reaction: '…ふん。誰にも聞かれたことがなかった、その問い。' },
  { id: 5, text: '「俺もあんたみたいに、ずっと走ってきた」', effect: { empathy: +20, guard: -10 }, reaction: 'ほう…。お前も、か。' },
  { id: 6, text: '「次の挑戦者に席を譲る勇気、あるか？」', effect: { fight: -20, yield: +25, guard: +10 }, reaction: '…なんだと？挑発か。' },
  { id: 7, text: '「勝ち続けて、見えなくなったものはあるか？」', effect: { fight: -15, empathy: +15, yield: +10 }, reaction: '…黙れ。だが…そうかもしれん。' },
  { id: 8, text: '「俺は勝ちたいわけやない。伝えたいことがある」', effect: { guard: -15, empathy: +10, fight: -5 }, reaction: '…伝えたいこと？言ってみろ。' },
  { id: 9, text: '「最初に負けた相手のこと、覚えてるか？」', effect: { fight: -10, empathy: +20, yield: +5 }, reaction: '…ああ。覚えている。あの時の俺は、まだ…' },
  { id: 10, text: '「あんたを倒したいんやない。隣に立ちたい」', effect: { guard: -20, empathy: +30, yield: +10 }, reaction: '…そんな言葉、初めて聞いた。' },
  { id: 11, text: '「お前みたいなやつ、簡単に倒せる」', effect: { fight: +15, guard: +20, empathy: -10 }, reaction: 'ふん、口だけだな。' },
  { id: 12, text: '「99連勝？運がよかっただけやろ」', effect: { fight: +20, guard: +15 }, reaction: '…次の試合で、後悔させてやる。' },
  { id: 13, text: '「あんた、ジャンケン以外に何が好きや？」', effect: { guard: -5, empathy: +8 }, reaction: '…ジャンケンだ、当然。…いや、本当にそうか？' },
  { id: 14, text: '「あんたの勝利を、もう誰も見てくれてないやろ？」', effect: { fight: -25, yield: +20, empathy: +5 }, reaction: '…！なんで、それを…' },
  { id: 15, text: '「次の世代に何を残せる？勝ち方じゃない、負け方や」', effect: { fight: -20, yield: +30, empathy: +15 }, reaction: '…俺は、勝ち方しか知らんかった。' },
  { id: 16, text: '「あんたが王座にいる限り、誰もあんたの隣に来れん」', effect: { fight: -15, yield: +20, guard: -5 }, reaction: '…孤独だと、言いたいのか。' },
]

export const INTRO = 'ふっ…99連勝の俺に、何ができる？じゃんけんで俺を倒す前に、まず言葉で来い。'
