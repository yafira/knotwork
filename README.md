# knotwork

my [are.na](https://www.are.na/yafira) channels, knotted together.

are.na shows channels as lists. knotwork shows them as a graph: every channel is a node, every block is a small dot around it, and when the same block lives in two places, the line between them is a knot. it also reaches past my own channels to the other people on are.na who keep the same blocks.

![the knotwork graph: my channels, their blocks, and other people's channels around the edge](docs/graph.png)

## screenshots

<img src="docs/screenshot-graph.png" alt="the graph in light mode, with the sample note in the corner" width="640">

<img src="docs/screenshot-channel.png" alt="a channel's drawer: its blocks, and who else keeps them" width="640">

<img src="docs/screenshot-drawer.png" alt="a channel open over the graph" width="640">

<img src="docs/screenshot-drift.png" alt="drift in dark mode, moving through one block at a time" width="640">

<img src="docs/screenshot-walk.gif" alt="a walk through the graph, sped up" width="640">

## what's on it

- **graph** (`/`): my channels and every block inside them. pink lines join my channels that share blocks. hollow nodes around the edge are other people's channels that hold my blocks, each tied to the channels of mine it overlaps with most. hover a block to see it, click a channel to open it. the legend switches the other people's channels on and off
- **index** (`/channels`): every channel as a card, searchable and sortable
- **channel pages** (`/c/[slug]`): one channel's blocks, my note on it if there is one, and who else keeps its blocks
- **case study** (`/casestudy`): how the graph was built and why. the info icon in the header links here
- **drift** (`/drift`): one block at a time, moving on every 12 seconds. it mostly stays in one channel, sometimes crosses through a shared block into another, and now and then jumps. tick "wander" to let it walk into other people's channels. space pauses, the arrow keys step
- **make a map** (`/try`): enter any are.na username and get a sample map of their public channels. the map lives at `/u/[username]`, with an index of cards at `/u/[username]/channels`. the cards open on are.na

## make your own map

anyone can enter an are.na username at `/try` and get a sample map of their public channels, at `/u/[username]`.

- a build reads the first 20 public channels of the username, and the first 100 blocks of each. the map says how many channels it shows out of the total
- links only show blocks shared between channels in the sample
- a build is saved as one private file per username in vercel blob. a second build within an hour returns the saved map instead of rebuilding
- the builder paces its are.na requests, and waits and retries when are.na rate limits it
- the graph and the index are the two views of a map, the same as on this site

the map builder needs `BLOB_READ_WRITE_TOKEN`, which vercel adds when a blob store is connected to the project. pull it locally with `npx vercel env pull .env.local`.

## run it

```
npm install
npm run dev
```

then open http://localhost:3000. it needs node 20.9 or newer.

## keeping it in sync

- channel names, counts and blocks come live from are.na and are cached for an hour
- index thumbnails and the pink lines between my channels come from `data/snapshot.json`. `npm run sync` rebuilds it in about a minute and a half
- other people's channels come from `data/connections.json`. `npm run sync:connections` rebuilds it. it asks are.na about every block, so it takes around 35 minutes without a token. stop it whenever and run it again to carry on
- commit the data files after a sync

an are.na personal access token in `ARENA_TOKEN` raises the rate limit for the site and makes the connections sync much faster. put it in `.env.local` locally, and in your host's environment settings when deployed. it's optional.

## deploying

it's a plain next.js app, so any host that runs next.js works. set `ARENA_TOKEN` there if you have one.

## using it for your own are.na

change `USER` in `lib/shared.js`, `scripts/sync.mjs` and `scripts/sync-connections.mjs`, run both syncs, and empty out `notes/`.

## where things are

- `app/` pages and the `/api/` routes for blocks and connections
- `components/` the react pieces
- `lib/graph.js` the canvas graph, `lib/arena.js` are.na fetching, `lib/notes.js` the notes folder, `lib/shared.js` helpers
- `lib/build.js` builds a map from a username's channels, `lib/maps.js` saves and reads maps in vercel blob
- `app/api/map/[username]` the map api, `app/try` the username page, `app/u/[username]` the map pages
- `scripts/` the two syncs

data from the [are.na api](https://www.are.na/developers). type is ibm plex mono.
