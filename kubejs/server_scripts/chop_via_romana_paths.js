// Chop's Christmas Spectacular - Via Romana path blocks (Synergy Audit row 19)
// Only does anything once Via Romana is installed. Put it in after Via Romana loads cleanly.
// ColonyAutopilot lays DIRT_PATH + GRAVEL roads (read from its jar), so those are listed too.
ServerEvents.tags('block', event => {
  if (!Platform.isLoaded('via_romana')) return
  event.add('via_romana:path_block', ['minecraft:dirt_path', 'minecraft:gravel', 'minecraft:cobblestone'])
  if (Platform.isLoaded('mcwpaths')) event.add('via_romana:path_block', /^mcwpaths:/)
  // RoadWeaver (Q-10, 12-07): it adds no blocks of its own. Its road materials are vanilla blocks plus festivity:path_slab,
  // read from config/roadweaver/presets/*.json (dirt_path, coarse_dirt, gravel, cobblestone and slabs, stone/mud/stone brick roads).
  // Almost all of them already count through config/via_romana.json (path_block_ids / path_block_strings: path, brick, cobble,
  // sandstone, _slab, coarse_dirt...). Plain ground blocks that RoadWeaver also uses for natural roads (sand, podzol, stone, mud,
  // moss) are NOT added on purpose: they are ordinary terrain and would make every field count as a road.
  // festivity:path_slab is listed explicitly so it does not depend on the name match.
  event.add('via_romana:path_block', 'festivity:path_slab')
})
