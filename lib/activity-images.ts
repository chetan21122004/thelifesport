/** Stock imagery (Unsplash / Pexels). Replace with on-site photos when available. */

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

const pexels = (id: number, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`

/** Cricketer in outdoor nets (Pexels / Steward Masweneng) */
export const BATTING_LAB_HERO_IMAGE = pexels(9559761)

/** Cricketer batting, side profile (Pexels / Kalistro) */
export const BATTING_LAB_SECONDARY_IMAGE = pexels(31096662)

/** Activities dropdown / homepage carousel */
export const BATTING_LAB_NAV_IMAGE = pexels(9559761, 800)

/** Padel court with player (Unsplash / erjola qerimi) */
export const PADEL_HERO_IMAGE = unsplash("photo-1767128890609-227bdfdb7f5c")

/** Indoor padel court, racket and balls (Pexels / Critical Smith) */
export const PADEL_SECONDARY_IMAGE = pexels(32897040)

/** Activities dropdown / homepage carousel */
export const PADEL_NAV_IMAGE = unsplash("photo-1767128890609-227bdfdb7f5c", 800)