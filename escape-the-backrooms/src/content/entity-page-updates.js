/** Last substantial editorial update for each public entity dossier. */
export const entityPageUpdatedAt = Object.freeze({
  'snow-angel': '2026-12-30',
  strangler: '2026-12-30',
  wanderer: '2026-12-30',
  bacteria: '2026-12-30',
  'skin-stealer': '2026-12-30',
  smiler: '2026-12-30',
  hound: '2026-12-30',
  'male-deathmoth': '2026-12-30',
  'female-deathmoth': '2026-12-30',
  partygoer: '2026-12-30',
  scratcher: '2026-12-30',
  wretch: '2026-12-30',
  'mr-kitty': '2026-12-30',
  clump: '2026-12-30',
  animation: '2026-12-30',
  'aranea-membri': '2026-12-30',
  window: '2026-12-30',
  'party-host': '2026-12-30',
  'neighborhood-watch': '2026-12-30',
  faceling: '2026-12-30',
  partypooper: '2026-12-30',
})

export function getEntityPageUpdatedAt(addressBar) {
  return entityPageUpdatedAt[addressBar]
}
