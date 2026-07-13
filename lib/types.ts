export interface Game {
  id: string;
  title: string;
  short: string;
  long: string;
  cat: string;
  cover: string;
  color: string;
  best: number;
  plays: string;
}

export interface Score {
  rank: number;
  name: string;
  score: number;
  date: string;
}

export interface User {
  name: string;
}
