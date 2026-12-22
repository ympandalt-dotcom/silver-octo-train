# Fangtide

A 3D dinosaur survival game for phone and computer browsers. Tame and ride 15 species on a 2 km map with a city, desert, jungle, snow and volcano. Gather, craft, build a base, unlock 36 skins from the shop, capsules or daily wheel, and play with up to 7 friends.

## Put it online

In this repository on GitHub: Settings > Pages > Deploy from a branch > `main`, folder `/ (root)` > Save. The game appears at the address GitHub shows after a minute or two.

## Change things

| File | What it holds |
|---|---|
| `js/data.js` | Dinosaurs, skins, perks, recipes, wheel prizes, quests, prices |
| `js/config.js` | Allowed websites and the Sign in with Apple settings |
| `js/fork.js` | Copy guard |
| `js/world.js` | Island, sea, sky and plants |
| `js/city.js` | Saltspire City and the waystones |
| `js/gfx.js` | Glow, sun rays, colours and reflections |
| `js/net.js` | Multiplayer connection |
| `js/game.js` | Rules, dinosaur behaviour, combat, taming |
| `js/ui.js` | Screens and controls |
| `js/audio.js` | Sounds and music, all generated live |

## Sign in with Apple

It stays off until `js/config.js` has a Services ID and return URL. Those need a paid Apple Developer account. Once on, each Apple account gets its own save on the device. Syncing between devices would need a server.

## Multiplayer

On your own site the game connects players with PeerJS and its free public server, loaded from jsDelivr. One player makes a room and shares the five-letter code. The room closes when that player leaves. Players connect directly to each other, so some strict networks may block it. Chat is limited to preset phrases.

## About the copy guard

`js/fork.js` stops the game from starting on other common hosting sites. It cannot stop someone from forking a public repository or from removing the check. To block forks, make the repository private. `LICENSE` reserves all rights to the original work.
