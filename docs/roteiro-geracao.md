# NEXO Film Direction

The final film and the reference are already in source/. The prompts below document the visual direction. It is not necessary to generate media to run the project. To extract frames from the included video, use npm run frames:extract. For new generation, check the model costs before each call; results vary and may require review.

## Base Prompt (attach to all shots)

> Hyper-realistic premium automotive commercial, modern dark graphite semi-truck tractor with matching box trailer, no logos, no text, no brand marks, consistent vehicle design, cinematic anamorphic look, shallow depth of field, physically accurate reflections, slow smooth camera motion, no cuts, 16:9.

## Shots

| # | Frames | Specific Prompt |
|---|---|---|
| 1 | 000–059 | Dawn inside a gigantic modern distribution center. Camera starts extremely close to the truck's headlight, chrome and cab details catching cool industrial lights and warm sunrise through open dock doors, then slowly dollies back to reveal the full truck parked. Truck stays still. |
| 2 | 060–119 | The same truck begins to roll slowly out of the distribution center. Camera tracks alongside its flank in a smooth lateral move; industrial interior gives way to an open modern road at early morning. |
| 3 | 120–179 | The truck cruises a wide highway surrounded by mountains and natural landscape. Low front three-quarter angle emphasizing scale; warm sun glints across the graphite bodywork; background moves smoothly. |
| 4 | 180–239 | Camera slowly pushes in toward the cab while the truck drives; clean composition with negative space on the right for UI overlays. Daylight. No screens, no graphics. |
| 5 | 240–299 | Camera rises gradually into an aerial drone perspective; the truck travels a large highway toward a modern logistics hub; reveal infrastructure scale and road network. |
| 6 | 300–359 | The truck arrives and enters a large distribution center; camera settles into a wide cinematic hero framing, truck centered in the lower-middle, generous empty space above and below for title and buttons. Motion eases to a stop. |

Negative (if the model accepts): `text, letters, logo, watermark, subtitles, UI, people faces close-up, cuts, camera shake, morphing vehicle, changing truck color`.

## Checklist before extracting

- The truck maintains color, wheels, cab, and proportions in all scenes.
- No text/logo in the frames.
- Slow movement: between two consecutive frames there can be no jump (scroll exposes any cut).
- Scene 6 ends with free space for the title and buttons.
