import type { Player } from '@/types/player.ts'
export interface PlayedEntry {
  ids: number[],
  slot: number
}
export interface TeamData {
  //key: string
  key: "home"|"away"
  name: string
  available: Player[]
  lineup: number[]
  played: PlayedEntry[]
}
