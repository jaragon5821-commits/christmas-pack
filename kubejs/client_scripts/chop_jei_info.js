// chop_jei_info.js v0.1.0 (wreath fix batch B, row Q-22, 2026-12-07) - client script.
// JEI/REI "information" pages for event-only items: one line on where it comes from, one on what it is for.
// Items from a mod that is not loaded (or an id that does not exist yet) are skipped, so a missing item never breaks the rest.
// Plain, spoiler-light text. Edit the INFO table to add more.
(function () {
  if (typeof RecipeViewerEvents == 'undefined') return;
  const INFO = [
    ['chop:ribbon_token', ['Where from: rescuing someone from Santy Claws, driving him off, or breaking a Cursed Star.', 'What for: buys rewards at the Nice List, and goes into the Festive Heart recipe.']],
    ['chop:coal_token', ['Where from: dropped by Santy Claws\' minions while the Festivity bar is low (49 or less).', 'What for: buys rewards at the Naughty List.']],
    ['chop:claws_horn', ['Where from: bought on the Naughty List for 16 Coal Tokens (the quest Santy\'s Horn).', 'What for: blow it at night to call a Sour Elf pack to you.']],
    ['chop:festive_heart', ['Where from: crafted from magma cream, blaze powder, candy and a Ribbon Token.', 'What for: right-click a Clinker Gnome to wake it as your own pet Coal Gnome.']],
    ['chop:coal_chip', ['Where from: dropped by wild Coal Gnomes.', 'What for: nine chips craft one coal.']],
    ['festivity:gift_crate', ['Where from: Frozen Lure catches, sky presents and some advent doors.', 'What for: right-click to open. Holds one to three festive things.']],
    ['festivity:call_horn', ['Where from: sold by a traveling merchant.', 'What for: blow it to call a rare creature of the world you are in. One call every 3 days.']],
    ['festivity:market_banner', ['Where from: sold by a traveling merchant.', 'What for: use it on the ground to mark a spot where merchants may set up. One per player.']],
    ['festivity:flying_saddle', ['What for: fit it on your own tamed reindeer, or a big flyer you have befriended, to fly. Shears and sneak take it off.']],
    ['festivity:bakeoff_ribbon', ['Where from: the winner of a Gingerbread Bake-off.', 'What for: a prize to keep.']],
    ['festivity:ornament_hunt_gift', ['Where from: finding an ornament in an Ornament Hunt.', 'What for: use it to open it.']],
    ['festivity:whale_shell_horn', ['What for: blow it on a clear night under the open sky to call your whale.']],
    ['festivity:falling_star_shard', ['Where from: it drifts down while the whale sings.', 'What for: a keepsake from the night sky.']],
    ['chopblueprints:shop_deed', ['Where from: sold by the Shop Broker, a rare traveling merchant.', 'What for: a ready-made shop, already paid for. Use it to place it, then press Enter.']],
    ['chopblueprints:builder_cannon', ['Where from: craft it (iron, paper, dispenser, chest).', 'What for: builds a blueprint in front of itself using materials from a chest beside it.']],
    ['chopblueprints:builder_elf', ['Where from: craft it (Builder Cannon, cookie, red wool, green wool).', 'What for: put him in a cannon\'s elf slot and he builds much faster.']],
    ['shopfront:shop_ledger', ['Where from: craft it.', 'What for: place it in your shop room to open a shop. Right-click it to mark the area and set the shop type.']],
    ['shopfront:grand_opening_banner', ['Where from: sold by the Shop Broker.', 'What for: gives a new shop a boost on its opening day. Once per shop.']],
    ['shopfront:stock_lens', ['Where from: sold by the Shop Broker.', 'What for: shows what is selling best in your shop.']],
    ['shopfront:price_stamp', ['Where from: sold by the Shop Broker.', 'What for: sets a shelf price to the fair price.']],
    ['hearthkin:pet_compass', ['Where from: craft it (compass and lead).', 'What for: pick one of your pets and the needle points to it, or shows where it was last seen.']],
    ['hearthkin:feeder', ['Where from: craft it (oak planks and an iron ingot).', 'What for: put food in it and your hurt or hungry animals come to eat.']],
    ['hearthkin:feeder_bowl', ['Where from: craft it (bowl and a wooden slab).', 'What for: a small feeder for small animals.']]
  ];
  RecipeViewerEvents.addInformation('item', event => {
    INFO.forEach(e => {
      try { event.add(e[0], e[1].map(l => Text.of(l))); }
      catch (err) { console.warn('[chop jei info] skipped ' + e[0] + ': ' + err); }
    });
  });
})();
