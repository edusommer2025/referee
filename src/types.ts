export type CardColor = "yellow" | "red";

export interface CardEvent {
  minute: number;
  player: string;
  team: "home" | "away";
  color: CardColor;
}

export interface PenaltyEvent {
  minute: number;
  player: string;
  team: "home" | "away";
  scored: boolean;
}

export interface MatchRecord {
  id: string;
  date: string;
  competition: string;
  category: string;
  venue: string;
  city: string;
  homeTeam: string;
  awayTeam: string;
  homeScore: number;
  awayScore: number;
  assistants: string;
  fourthOfficial: string;
  notes: string;
  cards: CardEvent[];
  penalties: PenaltyEvent[];
}


