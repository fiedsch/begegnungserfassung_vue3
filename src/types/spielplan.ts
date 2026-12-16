
export interface Scores {
  home: number | null
  away: number | null
}

export interface SpielplanDataEntry {
  home: number[]
  away: number[]
  scores: Scores
  result: string | null
}


