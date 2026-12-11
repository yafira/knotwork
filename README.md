# knotwork

my [are.na](https://www.are.na/yafira) channels, knotted together.

are.na shows channels as lists. knotwork shows them as a graph: every channel is a node, every block is a small dot around it, and when the same block lives in two places, the line between them is a knot. it also reaches past my own channels to the other people on are.na who keep the same blocks.

![the knotwork graph: my channels, their blocks, and other people's channels around the edge](docs/graph.png)

## what's on it

- **graph** (`/`): my channels and every block inside them. pink lines join my channels that share blocks. hollow nodes around the edge are other people's channels that hold my blocks, each tied to the channels of mine it overlaps with most. hover a block to see it, click a channel to open it. the legend switches the other people's channels on and off
- **index** (`/channels`): every channel as a card, searchable and sortable
- **channel pages** (`/c/[slug]`): one channel's blocks, my note on it if there is one, and who else keeps its blocks
- **case study** (`/casestudy`): how the graph was built and why. the info icon in the header links here
- **drift** (`/drift`): one block at a time, moving on every 12 seconds. it mostly stays in one channel, sometimes crosses through a shared block into another, and now and then jumps. tick "wander" to let it walk into other people's channels. space pauses, the arrow keys step

## planned: make your own map

the next step is letting other people build a map of their own public are.na channels. the plan:

- an entry page asks for an are.na username
- a background job reads their public channels (60 at most in the first version) and saves the result
- the result lives at `/u/[username]`, using the same views as this site
- results are stored in a key-value store (vercel kv is the plan), and people can delete their map

none of this is built yet. this readme will be updated when it is.

## run it

```
npm install
npm run dev
```

then open http://localhost:3000. it needs node 20.9 or newer.

## channel notes

any channel can have a short note from me that only lives here, not on are.na. write it as a text file in `notes/`, named after the channel (`notes/alt os.md` works). see [`notes/README.md`](notes/README.md).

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
- `scripts/` the two syncs

data from the [are.na api](https://www.are.na/developers). type is ibm plex mono.
