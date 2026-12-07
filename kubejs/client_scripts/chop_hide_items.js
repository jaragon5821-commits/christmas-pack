// Chop's Christmas Spectacular - hide uncraftable items from JEI (client side, Nov 2 2026)
// Merrymaking pine mantels need Happy Hallows pine wood, which is not in the pack.
RecipeViewerEvents.removeEntries('item', event => {
  event.remove('chop:advent_calendar')   // retired 2026-11-09 (Festivity advent calendar replaces it)
  // V-05 (12-07): display-only models that are registered as items; they show huge in JEI and are never handed to players
  if (Platform.isLoaded('festivity')) {
    ;['frostwick_peddler', 'runebound_scribe', 'stonewright_hauler', 'greenhouse_botanist', 'tackle_trader', 'shop_broker']
      .forEach(n => event.remove(`festivity:stall_${n}`))
    ;['war_flag_red', 'war_flag_green', 'war_snowball_pile', 'judges_table', 'score_card', 'lantern_string']
      .forEach(n => event.remove(`festivity:${n}`))
  }
  if (!Platform.isLoaded('merrymaking')) return
  ;['pine_mantel', 'aged_pine_mantel', 'exposed_pine_mantel', 'weathered_pine_mantel']
    .forEach(n => event.remove(`merrymaking:${n}`))
})
