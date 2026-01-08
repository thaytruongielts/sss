
export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: number;
  text: string;
  options: Option[];
  correctAnswer: string;
  explanation: string;
}

export interface TheorySection {
  title: string;
  content: string;
  formula?: string;
}
