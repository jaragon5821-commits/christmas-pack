// chop_whats_new.js v0.2.0 (wreath fix batch B, row Q-05, 2026-12-07) - "What's new" note, shown ONCE per pack update to each player on login.
// Edit WN_VERSION and WN_LINES at each release (and add the CHANGELOG.md entry). A player who has seen this version is not shown it again.
// Chat only (no screen, no client mod), so it works the same on LAN, e4mc and the server.
// WN_VERSION must match pack.toml's version. If the integrator bumps the pack version for the next release, bump this too.
const WN_VERSION = '2026.12.07-02'
// Lines are the 12-03 "Market Days" update (never shown in game before) plus the Handbook pages added since.
const WN_LINES = [
  'New title screen: northern lights and a falling star',
  'Traveling merchants visit towns with their own pop-up stalls (Call Horn, Market Banner)',
  'Town Days: Snowball War, Ornament Hunt, Gingerbread Bake-off and the Starlit Market',
  'Shops: buy a ready-made shop with a Shop Deed, run one with a co-owner, and stock the Builder\'s Supply',
  'New Pet Compass to find your pets, and a Feeder Bowl for small ones',
  'Something has been causing trouble around town',
  'Handbook: new pages on merchants, shops, the Builder Cannon and more. Lost your Handbook? A book and a snowball craft a new one'
]
const WN_CHANGELOG = 'https://github.com/jaragon5821-commits/christmas-pack/blob/test/CHANGELOG.md'
PlayerEvents.loggedIn(event => {
  let p = event.player
  try {
    if (String(p.persistentData.getString('chopWhatsNew')) == WN_VERSION) return
    event.server.scheduleInTicks(100, () => {
      try {
        p.tell(Text.gold('What\'s new in Chop\'s Christmas Special ' + WN_VERSION).bold())
        WN_LINES.forEach(l => p.tell(Text.of(' - ').gray().append(Text.white(l))))
        p.tell(Text.aqua('[Full changelog]').underlined().clickOpenUrl(WN_CHANGELOG).hover('Opens the changelog in your browser'))
        p.persistentData.putString('chopWhatsNew', WN_VERSION)
      } catch (e2) { console.warn('[chop whatsnew] tell failed: ' + e2) }
    })
  } catch (e) { console.warn('[chop whatsnew] ' + e) }
})
console.info('[chop whatsnew] v0.2.0 version ' + WN_VERSION + ', ' + WN_LINES.length + ' lines')