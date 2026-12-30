# City kit

[Location gallery](assets/city/locations.jpg) · [Cast gallery](assets/city/characters.jpg) · [Static GLB sets](assets/city/sets/) · [Transparent PNG poses](assets/city/cast/)

## One shot without new code

Install the tools listed in [README.md](README.md). Run `cd scripts` and `npm ci` once. Edit [city.json](scripts/city.json) and save it:

```json
{
  "location": "market-street",
  "cast": ["chef", "cat"],
  "action": "intro",
  "camera": "orbit",
  "seconds": 6
}
```

Run `npm run city:preview` to inspect `output/city-preview.jpg`. Run `npm run city` to make `output/market-street.mp4` at 1080 × 1920 and 60 fps. The output uses the location ID, so rename a take before rendering the same location again. The renderer uses `SHORT_AUDIO` or an existing matching voice cache if supplied. Otherwise the demo is silent.

```sh
# Override just the fields that change. Run these from scripts/.
npm run city -- --location city-park --cast grandma,rabbit --action wave --camera fixed
npm run city -- --location rooftop --cast courier,pigeon --action talk --camera push --seconds 8
npm run city -- --location farm-lane --cast cow --action walk
npm run city:tour
```

`city:tour` uses the default pairs below for three seconds each. `node render.mjs --episode city --location beachfront` uses that location's default cast without loading the JSON preset. To request ElevenLabs generation with a configured local key, use `private/city.txt` and `npm run city -- --voice`. Preview, tour and asset export do not make paid calls by default.

| Location ID | Default cast | Set pieces |
|---|---|---|
| `city-center` | police, dog | Shopfronts, crosswalk, minibus, street lights |
| `market-street` | vendor, monkey | Fruit stalls, striped canopies, pennants |
| `city-park` | grandma, rabbit | Trees, benches, flowers, fountain |
| `beachfront` | tourist, duck | Sand, palms, parasols, sailboat |
| `farm-lane` | farmer, cow | Barn, silo, fence, hills |
| `rooftop` | courier, pigeon | Sunset skyline, railing, string lights |

**People:** `student`, `vendor`, `police`, `doctor`, `child`, `grandma`, `courier`, `chef`, `mechanic`, `farmer`, `teacher`, `tourist`.

**Animals:** `cat`, `dog`, `cow`, `chicken`, `monkey`, `pigeon`, `rabbit`, `frog`, `duck`, `goat`, `panda`, `fox`.

**Motion:** `idle`, `wave`, `shock`, `talk`, `walk`, or `intro` (enter, react, talk). The action is shared by both actors except for the staged `intro`. **Camera:** `orbit`, `fixed` or `push`. **Duration:** 1–60 seconds. This is a shot builder, not an automatic plot generator.

## For editors and agents

- The static GLBs embed their textures. Import a set into Blender, add lights and a camera facing the stage from positive Z, and keep the acting lane at world Y = 0 clear. Browser-only outlines and grading are not baked into GLB.
- The 512 × 768 PNGs have matching foot origins and transparency. Use `<id>-<pose>.png` in a compositor. `intro` is a sequence, not a separate PNG.
- The animated renderer draws poses from source, not from the exported PNGs. `npm run city:export` rebuilds six previews, six GLBs and 120 PNGs under `assets/city/`. The two gallery JPEGs are documentation.
- For multiple beats, import the builders in a new episode and drive each actor separately. Reuse the world instance within the shot. `scripts/episodes/city.js` demonstrates assignment of textures, camera targets and contact shadows. Follow [SERIES.md](SERIES.md) for new stories.
