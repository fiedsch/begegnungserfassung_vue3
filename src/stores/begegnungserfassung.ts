import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { SpielplanDataEntry } from '@/types/spielplan'
import type { Player } from '@/types/player'
import type { TeamData } from '@/types/team.ts'

export interface StoreData extends Object {
  home: TeamData
  away: TeamData
  spielplan: SpielplanDataEntry[]
  spielplan_code: string
  numSlots: number
  disabled: boolean
  begegnungId: number
  webserviceUrl: string
  highlights: Map<string, string>
}

export const appStore = defineStore('app', () => {
  // State
  const home = ref<TeamData>({ key: 'home', name: '', available: [], lineup: [], played: [] })
  const away = ref<TeamData>({ key: 'away', name: '', available: [], lineup: [], played: [] })
  const spielplan = ref<SpielplanDataEntry[]>([])
  const spielplan_code = ref<string>('')
  const numSlots = ref<number>(0)
  const disabled = ref<boolean>(true)
  const begegnungId = ref<number>(0)
  const webserviceUrl = ref<string>('')
  const highlights = ref<Map<string, string>>(new Map())

  // Actions
  function initializeData() {
    if (home.value.lineup.length === 0) {
      home.value.lineup = makeLineuparray(numSlots.value)
    }
    if (away.value.lineup.length === 0) {
      away.value.lineup = makeLineuparray(numSlots.value)
    }
    spielplan.value.forEach((entry) => {
      if (typeof entry.scores === 'undefined') {
        entry.scores = { home: null, away: null }
      }
      if (typeof entry.result === 'undefined') {
        entry.result = null
      }
    })
    if (home.value.played.length === 0) {
      spielplan.value.forEach((entry, i) => {
        home.value.played.push({ ids: entry.home, slot: i + 1 })
      })
    }
    if (away.value.played.length === 0) {
      spielplan.value.forEach((entry, i) => {
        away.value.played.push({ ids: entry.away, slot: i + 1 })
      })
    }
  }

  function setData(data: StoreData): void {
    disabled.value = data?.disabled ?? false
    numSlots.value = data?.numSlots
    spielplan.value = data?.spielplan || []
    home.value = data?.home
    away.value = data?.away
    begegnungId.value = data?.begegnungId
    spielplan_code.value = data?.spielplan_code
    webserviceUrl.value = undefined !== data?.webserviceUrl ? data.webserviceUrl : ''
    setHighlights(undefined !== data?.highlights ? data.highlights : new Map())
    initializeData()
  }

  function makeLineuparray(n: number) {
    return new Array(n).fill(0)
  }

  function setHighlights(data: object): void {
    for (const [key, value] of Object.entries(data)) {
      highlights.value.set(key, value)
    }
  }

 function setHighlight(key: string, value: string): void {
   highlights.value.set(key, value)
  }

  function getHighlight(key: string): string | undefined {
    return highlights.value.get(key)
  }

  //function resultsTablePlayerChanged(data: object): void {
    function resultsTablePlayerChanged({ key, index, position, value }: { key: string, index: number, position: number, value: number }): void {
    // data ... { key: this.team.key, index: this.index, position: 0, value: value }
    if (key === 'home') {
      // @ts-expect-error home is possibly undefined
      home.value.played[index].ids[position] = value
      // @ts-expect-error spielplan.home is possibly undefined
      spielplan.value[index].home[position] = value
    } else {
      // @ts-expect-error away is possibly undefined
      away.value.played[index].ids[position] = value
      // @ts-expect-error spielplan.away is possibly undefined
      spielplan.value[index].away[position] = value
    }
  }
  function lineupPlayerChanged(suffix: string, slotnumber: number, selected: number): void {
    if (suffix === 'H') {
      home.value.lineup[slotnumber - 1] = selected
    } else {
      away.value.lineup[slotnumber - 1] = selected
    }
  }

  /**
     * Spieler, die eingesetzt wurden (und somit potenziell Highlights geworfen haben könnten)
     * Nur für diese ist es sinnvoll, einen Eintrag in der Highlights-Liste zu erstellen.
     *
     * @returns <{ pass: number, name: *, id: *, abbrev: string }>[]
     *
     * TODO (siehe auch https://github.com/fiedsch/begegnungserfassung/issues/9)
     */
  function playedAll() {
    console.log('playedAll() aufgerufen')
    const allIds: number[] = []
    spielplan.value.forEach((el) => {
      // console.log('el = ' + Object.keys(el)) // home,away,scores,result
      // @ts-expect-error el.home might be undefined
      allIds.push(home.value.lineup[el.home[0]])
      // @ts-expect-error el.away might be undefined
      allIds.push(away.value.lineup[el.away[0]])
      if (el.home.length > 1) {
        // @ts-expect-error el.home might be undefined
        allIds.push(home.value.lineup[el.home[1]])
        // @ts-expect-error el.away might be undefined
        allIds.push(away.value.lineup[el.away[1]])
      }
    })
    // no null values, no duplicates, destinct IDs only:
    return [
      ...new Set(
        allIds.filter((el: number) => {
          return el > 0
        }),
      ),
    ].map((id: number) => {
      return {
        id: id,
        name: '' + playerDetails(id, 'name'),
        abbrev: '' + abbrev(id),
        pass: playerDetails(id, 'pass'),
      }
    })
  }

  function playerDetails(id: number, field: string): string | number {
    let search = home.value.available.filter((el: Player) => {
      return el.id === id
    })
    if (search.length > 0) {
      // @ts-expect-error field might not be defined
      return search[0][field]
    }
    search = away.value.available.filter((el: Player) => {
      return el.id === id
    })
    if (search.length > 0) {
      // @ts-expect-error field might not be defined
      return search[0][field]
    }
    return id // return only the id as fallback and an "error marker"
  }

  function abbrev(id: number): string {
    let search = home.value.lineup.indexOf(id)
    if (search > -1) {
      return 'H' + (search + 1)
    }
    search = away.value.lineup.indexOf(id)
    if (search > -1) {
      return 'G' + (search + 1)
    }
    return '?' + id // return only the id as fallback and an "error marker"
  }

  return {
    home,
    away,
    spielplan,
    spielplan_code,
    numSlots,
    disabled,
    begegnungId,
    webserviceUrl,
    highlights,
    setData,
    // initializeData,
    // setHighlights,
    setHighlight,
    getHighlight,
    resultsTablePlayerChanged,
    lineupPlayerChanged,
    playedAll,
  }
})
