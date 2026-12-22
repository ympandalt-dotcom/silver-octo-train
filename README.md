# Fangtide

A 3D dinosaur survival game for phone and computer browsers. Play as 9 survivors with 30 skins, tame and ride 42 species, raid houses, camps and a giant furniture warehouse, walk through rift gates into seven dimensions, fight bosses, and collect 81 dinosaur skins in 8 rarities. There are three worlds with 19 islands and 7 dimensions, joined by gates, boats and teleports, and 11 cities. Modes: the island, Last Claw Royale (40 fighters, 7 maps), Horde, Grand Prix, Dino Brawl, Find da Dino's and maps made by players.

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
| `js/lands.js` | Egypt, Goldcrest Hills, Sugarfang, Titan Island and the sky cannons |
| `js/towns.js` | The ten newer cities, outposts and landmarks |
| `js/boats.js` | Boats and floating treasure |
| `js/modes.js` | Horde, Dino Brawl and the Grand Prix |
| `js/crazy.js` | Meteors, golden dinosaurs, jetpack, giant dinosaurs, the palace |
| `js/maker.js` | Map Maker pieces, share codes and the ready-made maps |
| `js/community.js` | Player skins and maps you have accepted into the game |
| `lan-server.js` | Play on one network with no internet |
| `js/plus.js` | PLUS membership perks |
| `js/gear.js` | Hats, armor, wings and other pieces that change a dinosaur's model |
| `js/city.js` | Saltspire City and the waystones |
| `js/gfx.js` | Glow, sun rays, colours and reflections |
| `js/net.js` | Multiplayer connection |
| `js/game.js` | Rules, dinosaur behaviour, combat, taming |
| `js/ui.js` | Screens and controls |
| `js/audio.js` | Plays the recorded sounds in `sounds/` |

## Play on LAN

Install [Node.js](https://nodejs.org) on one computer, download this repository to it, and run this in the game's folder:

```
node lan-server.js
```

It prints an address such as `http://192.168.1.20:8080`. Everyone on the same network opens that address, then Friends > Join the LAN game. Phones work too. Sign-in does not work on a LAN address. It has no password, so only run it on a network you trust.

## Add skins and maps players send you

Players email codes to the address in `js/data.js` (`SUBMIT`). Paste a skin code (`FTS1~...`) or map code (`FTM1~...`) into `js/community.js` with the player's name and commit. It then shows up for everyone. Character models arrive as 3D files and need converting to the game's own format first, so check who made them before using them.

## Fangtide PLUS

PLUS is a real-money membership, so the seller account must belong to an adult. Payments run through [Polar](https://polar.sh), which charges the buyer, handles sales tax, gives them a membership key and pays you. Its starter plan takes 5% + 50 cents of each payment, plus 1.5% for cards from outside the US, so $2 a month leaves you about $1.40.

1. On Polar make an organization, then a benefit of the type **License Keys**. Leave the activation limit off.
2. Make two subscription products, $2 monthly and $24 yearly, and add that benefit to both.
3. Make a checkout link for each product.
4. In `js/config.js` fill in `organizationId`, `benefitId`, both links and your portal address, then commit.
5. Buy one yourself with a 100% discount code and paste the key into Shop > PLUS to test it.

Perks: one free skin a day, 100 coins per 10 minutes of play, and 10,000 coins every 30 days. The numbers are at the top of `js/plus.js`. The game checks each key with Polar once a day and ends the perks when the membership ends. Coins from PLUS cannot be spent on capsules or wheels, because selling random prizes, above all to children, is restricted in some countries. Progress is stored in the player's browser, so someone technical can cheat their own save.

## Sign in with Apple

It stays off until `js/config.js` has a Services ID and return URL. Those need a paid Apple Developer account. Once on, each Apple account gets its own save on the device. Syncing between devices would need a server.

## Sign in with Google

Free. In Google Cloud Console create an OAuth client of type Web application, add your site's address under Authorized JavaScript origins, and paste the client ID into `js/config.js`.

## Multiplayer

On your own site the game connects players with PeerJS and its free public server, loaded from jsDelivr. One player makes a room and shares the five-letter code. The room closes when that player leaves. Players connect directly to each other, so some strict networks may block it. Chat messages are at most 120 characters, and links, phone numbers and common swear words are removed. Players can mute each other or turn chat off. No filter catches everything. Raiders, chests and both extra modes run on each player's own device.

## About the copy guard

`js/fork.js` stops the game from starting on other common hosting sites. It cannot stop someone from forking a public repository or from removing the check. To block forks, make the repository private. `LICENSE` reserves all rights to the original work.
