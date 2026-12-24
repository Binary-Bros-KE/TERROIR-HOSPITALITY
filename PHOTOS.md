# Photos and video

## The photo library
Every photo lives once in `src/photos/`, named by what it shows (`wine-pour.jpg`).
`src/data/content.js` lists them in `GALLERY` with a filter tag and a caption; the caption is also the alt text everywhere the photo appears.
The gallery grid uses a smaller copy in `src/photos/thumbs/` (WebP, 800 px wide) with the same name.

To add a photo: save it in `src/photos/`, make its thumb, and add a line to `GALLERY`.

## Slots
A slot is a `.ph` figure in a page. `USE` at the top of `src/photos.js` says which library photo fills it, so one photo can fill several slots.
A file named after the slot itself (`src/photos/promise-lodge.jpg`) still wins over `USE`. A slot with neither shows its illustration and label.
The trainer portraits on Our standard are still illustrations: only use photos of the actual trainers there.

JPG, PNG, WebP or AVIF, ideally under 400 KB.

| File name | Page | Shape | Size to aim for | Shot |
|---|---|---|---|---|
| `promise-trainer` | Home | 3:4 | 1200 x 1600 | Trainer working with the floor team |
| `promise-lodge` | Home | 16:9 | 1920 x 1080 | Briefing before guests arrive at a safari lodge |
| `promise-bar` | Home | 4:5 | 1200 x 1500 | Barista practising on the venue's own machine |
| `program-1` | Home | 4:5 | 1200 x 1500 | Setting up before opening night |
| `program-2` | Home | 4:5 | 1200 x 1500 | Barista session on site |
| `program-3` | Home | 4:5 | 1200 x 1500 | Supervisors in a coaching session |
| `program-4` | Home | 4:5 | 1200 x 1500 | Monthly refresher with the service team |
| `who-1` | Home | 4:3 | 1600 x 1200 | Table set for opening night |
| `who-2` | Home | 4:3 | 1600 x 1200 | Sundowners on a lodge deck |
| `who-3` | Home | 4:3 | 1600 x 1200 | Beach bar at a coastal resort |
| `who-4` | Home | 4:3 | 1600 x 1200 | Bar team in a city restaurant |
| `who-5` | Home | 4:3 | 1600 x 1200 | Service in a client lounge |
| `who-6` | Home | 4:3 | 1600 x 1200 | Planning session with a project team |
| `train-wine` | What we train | 4:3 | 1600 x 1200 | Sommelier practice at the table |
| `train-coffee` | What we train | 4:3 | 1600 x 1200 | Pouring milk into an espresso |
| `train-mixology` | What we train | 4:3 | 1600 x 1200 | Cocktail practice behind the bar |
| `train-hospitality` | What we train | 4:3 | 1600 x 1200 | Service practice on the floor |
| `train-leadership` | What we train | 4:3 | 1600 x 1200 | Supervisor leading a pre-shift briefing |
| `programs-1` | Programs | 4:3 | 1600 x 1200 | Setting up before opening night |
| `programs-2` | Programs | 4:3 | 1600 x 1200 | Barista session on site |
| `programs-3` | Programs | 4:3 | 1600 x 1200 | Supervisors in a coaching session |
| `programs-4` | Programs | 4:3 | 1600 x 1200 | Monthly refresher with the service team |
| `programs-5` | Programs | 4:3 | 1600 x 1200 | Cocktail masterclass |
| `about-session` | Our standard | 4:3 | 1600 x 1200 | Tasting session with a restaurant team |
| `trainer-wine` | Our standard | 3:4 | 1200 x 1600 | Lead trainer, wine |
| `trainer-coffee` | Our standard | 3:4 | 1200 x 1600 | Lead trainer, coffee |
| `trainer-mixology` | Our standard | 3:4 | 1200 x 1600 | Lead trainer, mixology |
| `trainer-service` | Our standard | 3:4 | 1200 x 1600 | Lead trainer, hospitality and leadership |
| `contact-welcome` | Contact | 4:5 | 1200 x 1500 | Welcome at a coastal resort |
| `moment-1` to `moment-3` | Home | 3:4, 4:3, 4:3 | 1600 wide | Inside a Terroir session mosaic |
| `about-hall` | Our standard | 4:3 | 1600 x 1200 | Training in the venue's own space |

## Video
Short muted loops live in `src/media/` as `name.mp4` plus a poster frame `name.webp`, listed in `FILMS` in `src/data/content.js`.
The home hero uses three portrait clips side by side (two on a tablet, one on a phone), so portrait phone footage works there at full sharpness.
Keep each clip under about 1.5 MB: 7 to 12 seconds, no sound track, H.264. With ffmpeg:

```bash
ffmpeg -t 12 -i raw.mp4 -an -c:v libx264 -preset slow -crf 28 -pix_fmt yuv420p -movflags +faststart src/media/name.mp4
ffmpeg -ss 0.4 -i src/media/name.mp4 -frames:v 1 -c:v libwebp -quality 72 src/media/name.webp
```

The client's original uploads are kept in `raw-uploads/`, which git ignores.
