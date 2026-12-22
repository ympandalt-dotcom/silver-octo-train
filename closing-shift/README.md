# Lou's Fun Barn

A first-person liminal horror game for phone and computer browsers. No build step and no dependencies: open `index.html`.

- `js/gfx.js`: shaders, textures and mesh helpers
- `js/world.js`: the shop, the maze, crawl spaces and baked light
- `js/foes.js`: models for Lou, Fou and the players
- `js/story.js`: the ending: the road, Cou, Fou's rooms and home
- `js/finale.js`: the house, the fight, the bomb and the way out
- `js/net.js`: online co-op for up to 4 (PeerJS introduces the phones, then they talk directly)
- `js/game.js`: sound, rules, rendering and controls

The on-screen lettering is VCR OSD Mono by Riciery Leal, loaded from CDNFonts, with VT323 as a fallback.

The recorded sounds in `sounds.json` are CC0, reused from this repository's `sounds/sfx.json`.

All characters, shop names and artwork are original.
