
import { Question, TheorySection } from './types';

export const THEORY_DATA: TheorySection[] = [
  {
    title: "1. So sánh bằng",
    content: "Dùng để so sánh hai đối tượng có tính chất tương đồng.",
    formula: "S1 + V + AS + ADJ/ADV + AS + S2 + (trợ từ)"
  },
  {
    title: "2. So sánh không bằng",
    content: "Dùng để so sánh hai đối tượng không tương đồng.",
    formula: "S1 + V + NOT + AS/SO + ADJ/ADV + AS + S2 + (trợ từ)"
  },
  {
    title: "3. So sánh hơn",
    content: "Dùng cho tính từ ngắn (-er) hoặc tính từ dài (more).",
    formula: "Ngắn: ADJ-ER + THAN | Dài: MORE + ADJ + THAN"
  },
  {
    title: "4. So sánh nhất",
    content: "Dùng để so sánh một đối tượng với tất cả đối tượng còn lại trong nhóm.",
    formula: "Ngắn: THE + ADJ-EST | Dài: THE + MOST + ADJ"
  },
  {
    title: "5. So sánh kép",
    content: "Càng... thì càng... (Đồng tiến) hoặc Càng ngày càng... (Lũy tiến).",
    formula: "The more/-er + S + V, the more/-er + S + V"
  },
  {
    title: "6. So sánh gấp bội",
    content: "Gấp đôi, gấp ba, một nửa...",
    formula: "S + V + multiple numbers + AS + adj/adv + AS + N"
  }
];

export const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "I think spring is ________ season of the year.",
    options: [
      { id: "A", text: "beautiful" },
      { id: "B", text: "very beautiful" },
      { id: "C", text: "more beautiful" },
      { id: "D", text: "the most beautiful" }
    ],
    correctAnswer: "D",
    explanation: "Cấu trúc so sánh nhất đối với tính từ dài: the + most + adj/adv."
  },
  {
    id: 2,
    text: "The larger the apartment is, the ________ its price is.",
    options: [
      { id: "A", text: "expensive" },
      { id: "B", text: "more expensive" },
      { id: "C", text: "expensively" },
      { id: "D", text: "most expensive" }
    ],
    correctAnswer: "B",
    explanation: "Cấu trúc so sánh kép (đồng tiến): The more/-er + S + V, the more/-er + S + V."
  },
  {
    id: 3,
    text: "The faster we walk, ________ we will get there.",
    options: [
      { id: "A", text: "the soonest" },
      { id: "B", text: "the soon" },
      { id: "C", text: "the more soon" },
      { id: "D", text: "the sooner" }
    ],
    correctAnswer: "D",
    explanation: "Soon là trạng từ ngắn -> dùng đuôi -er -> the sooner."
  },
  {
    id: 4,
    text: "“Why did you buy these oranges?” ” “They were ________ I could find.”",
    options: [
      { id: "A", text: "cheapest" },
      { id: "B", text: "cheapest ones" },
      { id: "C", text: "the cheapest ones" },
      { id: "D", text: "the most cheapest" }
    ],
    correctAnswer: "C",
    explanation: "Cheap là tính từ ngắn, so sánh nhất dùng the + adj-est. Ones thay thế cho oranges."
  },
  {
    id: 5,
    text: "She plays the piano ________ as her sister does.",
    options: [
      { id: "A", text: "as beautifully" },
      { id: "B", text: "more beautifully" },
      { id: "C", text: "as beautiful" },
      { id: "D", text: "the most beautifully" }
    ],
    correctAnswer: "A",
    explanation: "So sánh bằng: as + adv + as. Dùng beautifully vì bổ nghĩa cho động từ plays."
  },
  {
    id: 6,
    text: "The streets are getting more and ________ these days.",
    options: [
      { id: "A", text: "crowded" },
      { id: "B", text: "less crowded" },
      { id: "C", text: "more crowded" },
      { id: "D", text: "most crowded" }
    ],
    correctAnswer: "C",
    explanation: "So sánh kép lũy tiến tính từ dài: more and more + adj."
  },
  {
    id: 7,
    text: "New York City’s Central Park is nearly twice as large ________ second smallest country.",
    options: [
      { id: "A", text: "as" },
      { id: "B", text: "is the" },
      { id: "C", text: "as is" },
      { id: "D", text: "as the" }
    ],
    correctAnswer: "D",
    explanation: "Cấu trúc so sánh gấp bội: twice as adj as the + N."
  },
  {
    id: 8,
    text: "You must explain your problems ________.",
    options: [
      { id: "A", text: "as clear as you can" },
      { id: "B", text: "as clearly as you can" },
      { id: "C", text: "as clear than you are" },
      { id: "D", text: "as clearly as you are" }
    ],
    correctAnswer: "B",
    explanation: "Bổ nghĩa cho động từ explain cần trạng từ clearly. Cấu trúc as... as possible/can."
  },
  {
    id: 9,
    text: "Phil is ________ person we have ever known.",
    options: [
      { id: "A", text: "the happier" },
      { id: "B", text: "the happiest" },
      { id: "C", text: "happier" },
      { id: "D", text: "happiest" }
    ],
    correctAnswer: "B",
    explanation: "So sánh nhất với tính từ ngắn: the happiest."
  },
  {
    id: 10,
    text: "Which woman are you going to vote for? – I’m not sure. Everyone says that Joan is ________.",
    options: [
      { id: "A", text: "smarter" },
      { id: "B", text: "the smarter" },
      { id: "C", text: "more smarter" },
      { id: "D", text: "more smart" }
    ],
    correctAnswer: "B",
    explanation: "Dùng 'the' trước so sánh hơn khi chỉ chọn 1 trong 2 đối tượng đã xác định."
  },
  {
    id: 11,
    text: "I thought this test would be difficult, but it is ________ test I’ve ever taken.",
    options: [
      { id: "A", text: "the easiest" },
      { id: "B", text: "easier" },
      { id: "C", text: "the most easy" },
      { id: "D", text: "easily" }
    ],
    correctAnswer: "A",
    explanation: "So sánh nhất của easy là easiest."
  },
  {
    id: 12,
    text: "It’s too noisy here. Can we go somewhere ________?",
    options: [
      { id: "A", text: "noisier" },
      { id: "B", text: "more quiet" },
      { id: "C", text: "more noisy" },
      { id: "D", text: "quieter" }
    ],
    correctAnswer: "D",
    explanation: "Quiet là tính từ đặc biệt thường dùng dạng ngắn: quieter."
  },
  {
    id: 13,
    text: "________ the time passes, ________ I feel! The deadline of my thesis is coming.",
    options: [
      { id: "A", text: "The faster / the nervous" },
      { id: "B", text: "The more fast / the nervous" },
      { id: "C", text: "The fast / the more nervous" },
      { id: "D", text: "The faster / the more nervous" }
    ],
    correctAnswer: "D",
    explanation: "So sánh kép: The faster..., the more nervous..."
  },
  {
    id: 14,
    text: "China is the country with ________ population.",
    options: [
      { id: "A", text: "the larger" },
      { id: "B", text: "the more large" },
      { id: "C", text: "the largest" },
      { id: "D", text: "the most large" }
    ],
    correctAnswer: "C",
    explanation: "So sánh nhất: the largest population."
  },
  {
    id: 15,
    text: "She sat there quietly, but she was getting ________. Finally she exploded.",
    options: [
      { id: "A", text: "more and more angrily" },
      { id: "B", text: "the more angry" },
      { id: "C", text: "angrier and angrier" },
      { id: "D", text: "the most angry" }
    ],
    correctAnswer: "C",
    explanation: "So sánh lũy tiến tính từ ngắn: angrier and angrier."
  },
  {
    id: 16,
    text: "For ________, it is certain that in the future some things will be very different.",
    options: [
      { id: "A", text: "the better or the worse" },
      { id: "B", text: "the good or the bad" },
      { id: "C", text: "good or bad" },
      { id: "D", text: "better or worse" }
    ],
    correctAnswer: "D",
    explanation: "Thành ngữ: For better or worse."
  },
  {
    id: 17,
    text: "Her grandfather’s illness was ________ we thought at first.",
    options: [
      { id: "A", text: "more seriously as" },
      { id: "B", text: "as seriously as" },
      { id: "C", text: "more serious than" },
      { id: "D", text: "as serious than" }
    ],
    correctAnswer: "C",
    explanation: "So sánh hơn tính từ dài: more serious than."
  },
  {
    id: 18,
    text: "My brother went to bed ________ usual because he was tired.",
    options: [
      { id: "A", text: "more early than" },
      { id: "B", text: "as early as" },
      { id: "C", text: "more earlier as" },
      { id: "D", text: "earlier than" }
    ],
    correctAnswer: "D",
    explanation: "Early -> earlier than."
  },
  {
    id: 19,
    text: "________ you study for these exams, ________ you will do.",
    options: [
      { id: "A", text: "The harder / the better" },
      { id: "B", text: "The more / the much" },
      { id: "C", text: "The hardest / the best" },
      { id: "D", text: "The more hard / the more good" }
    ],
    correctAnswer: "A",
    explanation: "The harder..., the better... (well -> better)."
  },
  {
    id: 20,
    text: "That is his house which is ________ mine.",
    options: [
      { id: "A", text: "twice as big as" },
      { id: "B", text: "as twice big as" },
      { id: "C", text: "as two times big as" },
      { id: "D", text: "as big as twice" }
    ],
    correctAnswer: "A",
    explanation: "Số lần + as + adj + as."
  },
  {
    id: 21,
    text: "My town is ________ this city.",
    options: [
      { id: "A", text: "more peaceful" },
      { id: "B", text: "more peacefully than" },
      { id: "C", text: "peaceful than" },
      { id: "D", text: "more peaceful than" }
    ],
    correctAnswer: "D",
    explanation: "So sánh hơn tính từ dài: more peaceful than."
  },
  {
    id: 22,
    text: "I was ill yesterday but I am ________ today.",
    options: [
      { id: "A", text: "better" },
      { id: "B", text: "gooder" },
      { id: "C", text: "weller" },
      { id: "D", text: "best" }
    ],
    correctAnswer: "A",
    explanation: "Good/Well -> better."
  },
  {
    id: 23,
    text: "Monkeys are ________ learners than elephants.",
    options: [
      { id: "A", text: "faster" },
      { id: "B", text: "very fast" },
      { id: "C", text: "more faster" },
      { id: "D", text: "more fast" }
    ],
    correctAnswer: "A",
    explanation: "Fast -> faster."
  },
  {
    id: 24,
    text: "The use of detail is ________ method of developing a controlling idea.",
    options: [
      { id: "A", text: "more common" },
      { id: "B", text: "common" },
      { id: "C", text: "most common" },
      { id: "D", text: "the most common" }
    ],
    correctAnswer: "D",
    explanation: "Common thường dùng như tính từ dài trong so sánh nhất: the most common."
  },
  {
    id: 25,
    text: "It seems that ________ it is at night, ________ he plays his music!",
    options: [
      { id: "A", text: "the less/ the more loud" },
      { id: "B", text: "the less/less" },
      { id: "C", text: "the more late/ the more loudly" },
      { id: "D", text: "the later / the louder" }
    ],
    correctAnswer: "D",
    explanation: "The later, the louder."
  },
  {
    id: 26,
    text: "It gets ________ when the winter is coming.",
    options: [
      { id: "A", text: "cold and cold" },
      { id: "B", text: "the coldest and coldest" },
      { id: "C", text: "colder and colder" },
      { id: "D", text: "more and more cold" }
    ],
    correctAnswer: "C",
    explanation: "Lũy tiến: colder and colder."
  },
  {
    id: 27,
    text: "The cuisine of France is ________.",
    options: [
      { id: "A", text: "more famous than that of England" },
      { id: "B", text: "famous than the cuisine of England" },
      { id: "C", text: "more famous than which of England" },
      { id: "D", text: "as famous than that of England" }
    ],
    correctAnswer: "A",
    explanation: "That thay thế cho 'the cuisine' để tránh lặp."
  },
  {
    id: 28,
    text: "My sister is two years ________ than me.",
    options: [
      { id: "A", text: "young" },
      { id: "B", text: "so young" },
      { id: "C", text: "younger" },
      { id: "D", text: "the youngest" }
    ],
    correctAnswer: "C",
    explanation: "Younger than."
  },
  {
    id: 29,
    text: "What is the ________ movie you have ever seen?",
    options: [
      { id: "A", text: "worst" },
      { id: "B", text: "baddest" },
      { id: "C", text: "most bad" },
      { id: "D", text: "the worst" }
    ],
    correctAnswer: "A",
    explanation: "Bad -> worst (the đã có sẵn ở câu hỏi)."
  },
  {
    id: 30,
    text: "The Missouri River is the ________ river in the United States.",
    options: [
      { id: "A", text: "long" },
      { id: "B", text: "longer" },
      { id: "C", text: "longest" },
      { id: "D", text: "most long" }
    ],
    correctAnswer: "C",
    explanation: "So sánh nhất của long là longest."
  }
];
