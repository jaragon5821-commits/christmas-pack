// chop_handbook_recipe.js v0.1.0 (Lorekeeper/wreath fix batch B, row Q-19, 2026-12-07)
// A lost Handbook can be crafted again, so players don't need an op: a book and a snowball, shapeless.
// The result is the same item the starter kit gives (guideme:guide with guide id chopxmas:handbook).
// Needs GuideME; without it the script does nothing.
if (Platform.isLoaded('guideme')) {
  ServerEvents.recipes(event => {
    try {
      event.shapeless(Item.of('guideme:guide[guideme:guide_id="chopxmas:handbook"]'), ['minecraft:book', 'minecraft:snowball'])
        .id('chop:handbook_replacement')
    } catch (e) { console.warn('[chop handbook recipe] ' + e) }
  })
}
