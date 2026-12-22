# Fangtide

A 3D dinosaur survival game for phone and computer browsers. Tame and ride 18 species, raid houses and camps, fight bosses, and collect 68 skins, 32 of which change the dinosaur's model. Three modes: the island, Last Claw Royale and Find da Dino's.

## Put it online

In this repository on GitHub: Settings > Pages > Deploy from a branch > `main`, folder `/ (root)` > Save. The game appears at the address GitHub shows after a minute or two.

## Change things

| File | What it holds |
|---|---|
| `js/data.js` | Dinosaurs, skins, perks, recipes, wheel prizes, quests, prices |
| `js/config.js` | Allowed websites and the Sign in with Apple settings |
| `js/fork.js` | Copy guard |
| `js/world.js` | Island, sea, sky and plants |
| `js/places.js` | Camps, houses, Area 51, winter village, boss arena, royale towns |
| `js/action.js` | Guns, raiders, chests, the Drowned King, both extra modes |
| `js/gear.js` | Hats, armor, wings and other pieces that change a dinosaur's model |
| `js/city.js` | Saltspire City and the waystones |
| `js/gfx.js` | Glow, sun rays, colours and reflections |
| `js/net.js` | Multiplayer connection |
| `js/game.js` | Rules, dinosaur behaviour, combat, taming |
| `js/ui.js` | Screens and controls |
| `js/audio.js` | Plays the recorded sounds in `sounds/` |

## Sign in with Apple

It stays off until `js/config.js` has a Services ID and return URL. Those need a paid Apple Developer account. Once on, each Apple account gets its own save on the device. Syncing between devices would need a server.

## Sign in with Google

Free. In Google Cloud Console create an OAuth client of type Web application, add your site's address under Authorized JavaScript origins, and paste the client ID into `js/config.js`.

## Multiplayer

On your own site the game connects players with PeerJS and its free public server, loaded from jsDelivr. One player makes a room and shares the five-letter code. The room closes when that player leaves. Players connect directly to each other, so some strict networks may block it. Chat is limited to preset phrases. Raiders, chests and both extra modes run on each player's own device.

## About the copy guard

`js/fork.js` stops the game from starting on other common hosting sites. It cannot stop someone from forking a public repository or from removing the check. To block forks, make the repository private. `LICENSE` reserves all rights to the original work.
