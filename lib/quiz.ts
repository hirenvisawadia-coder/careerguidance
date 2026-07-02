import { QuizQuestion } from "./types";

export const quizQuestions: QuizQuestion[] = [
  {
    question: "When you imagine yourself at work one day, where are you?",
    options: [
      { text: "Standing in a courtroom, making an argument", traitWeights: { courtroom: 3 } },
      { text: "In a meeting room negotiating a deal", traitWeights: { business: 2, strategy: 2 } },
      { text: "In an office writing a legal brief or researching a case", traitWeights: { research: 3 } },
      { text: "Out in the community, meeting with people who need help", traitWeights: { advocacy: 2, publicService: 2 } },
    ],
  },
  {
    question: "Which of these matters most to you in a future career?",
    options: [
      { text: "Making a lot of money", traitWeights: { business: 3 } },
      { text: "Helping people who don't have a voice", traitWeights: { advocacy: 3, publicService: 1 } },
      { text: "Being seen as fair and unbiased", traitWeights: { neutrality: 3 } },
      { text: "Solving complex intellectual puzzles", traitWeights: { research: 3 } },
    ],
  },
  {
    question: "A friend asks you to settle an argument between them and someone else. What do you do?",
    options: [
      { text: "Listen to both sides and make an impartial call", traitWeights: { neutrality: 3 } },
      { text: "Take my friend's side and help them make their case", traitWeights: { advocacy: 2, courtroom: 1 } },
      { text: "Try to find a compromise that works for both", traitWeights: { strategy: 2, business: 1 } },
      { text: "Research similar situations to see what's fair", traitWeights: { research: 2, neutrality: 1 } },
    ],
  },
  {
    question: "Which school activity sounds most appealing?",
    options: [
      { text: "Mock trial or debate team", traitWeights: { courtroom: 3, advocacy: 1 } },
      { text: "Student government or Model UN", traitWeights: { strategy: 2, business: 1 } },
      { text: "Volunteering with a community organization", traitWeights: { publicService: 3, advocacy: 1 } },
      { text: "Academic research or writing for the school paper", traitWeights: { research: 3 } },
    ],
  },
  {
    question: "How do you feel about public speaking and arguing in front of others?",
    options: [
      { text: "Love it — I want to do it as much as possible", traitWeights: { courtroom: 3 } },
      { text: "I like it in smaller settings, like negotiations", traitWeights: { strategy: 2, business: 1 } },
      { text: "I'd rather write and prepare arguments than deliver them out loud", traitWeights: { research: 2, strategy: 1 } },
      { text: "I like using it to stand up for people who can't speak for themselves", traitWeights: { advocacy: 3 } },
    ],
  },
  {
    question: "What kind of impact do you want your work to have?",
    options: [
      { text: "Protecting communities from crime", traitWeights: { publicService: 3, courtroom: 1 } },
      { text: "Helping businesses grow and succeed", traitWeights: { business: 3 } },
      { text: "Fighting for social change and civil rights", traitWeights: { advocacy: 3, publicService: 1 } },
      { text: "Making sure the legal system runs fairly for everyone", traitWeights: { neutrality: 3 } },
    ],
  },
  {
    question: "Money vs. mission — which matters more to you right now?",
    options: [
      { text: "A high salary is a top priority", traitWeights: { business: 3 } },
      { text: "I care more about doing meaningful work, even if it pays less", traitWeights: { publicService: 2, advocacy: 2 } },
      { text: "I want a balance of both", traitWeights: { strategy: 1, business: 1, publicService: 1 } },
    ],
  },
  {
    question: "When there's a conflict, what's your instinct?",
    options: [
      { text: "Pick a side and fight for it", traitWeights: { advocacy: 2, courtroom: 2 } },
      { text: "Stay neutral and help both sides find common ground", traitWeights: { neutrality: 3, strategy: 1 } },
      { text: "Analyze the facts carefully before doing anything", traitWeights: { research: 3 } },
    ],
  },
  {
    question: "Which legal character appeals to you most?",
    options: [
      { text: "The sharp courtroom lawyer who never loses a case", traitWeights: { courtroom: 3, advocacy: 1 } },
      { text: "The powerful corporate dealmaker", traitWeights: { business: 3, strategy: 2 } },
      { text: "The wise judge who makes the final call", traitWeights: { neutrality: 3, research: 1 } },
      { text: "The lawyer fighting for the underdog", traitWeights: { advocacy: 3, publicService: 2 } },
    ],
  },
];
