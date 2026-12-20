# Take a ride with Mark

A bicycle trip through an illustrated Copenhagen. Follow Mark Topper Diderichsen from his first PHP contributions to the engineering work behind flight updates, commerce and temperature records.

![The studio at sunset](public/ride.jpg)

Scroll, swipe or use Page Down. Start the ride and follow Next stop for a keyboard tour. Route opens the chapter list. Each Stop link has a stable fragment you can copy. Reading mode presents the same stops as illustrated articles. It also works without JavaScript. The four side streets are optional. Press Escape to return. The radio plays original synthesized music after activation.

## Run locally

Use Node 24 LTS and npm. From a clean checkout run these commands.

    npm ci
    npm run build
    npm test
    npm run preview

Use npm run dev for live editing. Astro emits a static dist directory. No environment file, hosted service or account is required. The canonical address is https://journey.marktopper.com/. Publication of the repository is separate from site deployment.

## Extend the route

- Add a record in src/story.js with a permanent slug and increasing route coordinate. The stop begins at that coordinate and lasts until the next stop. Check the chapter in both directions. Keep dates and responsibilities grounded in public work.
- The approach in src/city/north.js joins the quays at 150. The map uses 724 drawing units across. Edit src/components/School.astro for the school neighborhood and src/city/art for the harbor. The camera, wheels, pedals and captions follow the same route. Update the depth tests when adjusting a foreground mask.
- The build generates the seasonal SVGs and the script-free school illustration. Change src/seasons.js for Copenhagen calendar rules. Preview with /?season=easter or substitute new-year, blossom, constitution, summer, autumn, halloween or christmas. Try /?season=none&friday=1 locally.
- Check keyboard focus, motion changes, narrow screens, studio controls, weather and all four detours. Check the return to the desk after the last stop. The tests read the production build, so rebuild before testing.

## Credits

Story, portfolio sources and original Copenhagen ride by Mark Topper Diderichsen. The illustrated studio, cyclist sprites and linden were made for Mark’s portfolio with ImageGen. The city is a fictional map. The parcel, illustrated device layouts and sample coverage numbers are teaching devices. The previous technical account of the bicycle ride informed the railway chapter. The work described for Ulties includes team contributions. Outcall was Mark's solo project.

The public edition uses its own typeset signs, mug and Friday drink. Company and project names identify the work described. DM Sans and Silkscreen are distributed via Fontsource under the SIL Open Font License. See credits for their notices. Dependencies retain their own licenses. No new license is granted for the project.

## Browser checks

With the production preview running on port 4321, run `npm run test:browser` in a second terminal. The default uses installed Google Chrome. For a Playwright browser, run `npx playwright install firefox` then `ENGINE=firefox npm run test:browser`. Substitute webkit or chromium for other engines.

## The Impossible Desk · experimental route

Open `/desk/` on the preview. The illustrated bicycle ride still lives at `/`. The desk is a thematic tour of Mark’s work from the first line of PHP through to Eupry. Its desktop scenes follow one fictional night in Copenhagen. Check the field notes for dates, collaborators and the status of work planned for 2027.

- Autoplay takes about 2 minutes and 45 seconds. Start anywhere, pause with the same button and resume from the current position. It stops at daybreak. Scrolling, switching tabs or opening an activity pauses playback. Audio remains independent.
- Scroll or swipe to move forward or backward. Tap an object or the arrow beside its prompt to play the action. The return arrow rewinds it. Manual input interrupts the action.
- Use Chapters, left and right arrow keys or a URL such as `/desk/#airport`, `/desk/#vigo` or `/desk/#puzzible` to skip ahead. Explore the gold prompts for optional activities. The objects on the last desk take you back to earlier chapters.
- Sound starts off. The sound button enables the synthesized ambience and cues.
- Résumé opens the illustrated reading edition at `/desk/?read`. It includes all 21 source stories and links. Reduced motion, disabled JavaScript, unavailable WebGL 2 and a failed scene load also use this path. The examples, records and people in these scenes are fictional. No actions connect to live systems.

### How it works

Three.js renders a continuous shelf of miniature projects in one room. Scroll position drives the moving camera, the folded note and the mechanisms on the bench. Both neighboring models occupy the scene during each crossing. Chapter links and keyboard shortcuts remain direct jumps. The renderer keeps nearby models loaded and disposes distant geometry. The twelve original ImageGen illustrations in public/desk supply the framed prints, puzzle, cover and reading edition. Three additional stills show the puzzle, test report and phone in the book.

The script in src/desk/playback.js maps elapsed time to distance in both directions. Each chapter allocates time for its introduction and outcome, then advances the camera across the bench. To refine a transition, scrub from 72% of a chapter to the start of the next. Check the horizon, foreground props, moving shadows and both endpoints in reverse. The HTML captions fade at the middle of the move.

1. Edit src/desk/chapters.js to change copy, story references and focal points. Keep the references aligned with src/story.js.
2. Scene geometry uses a 1672 × 941 reference frame. Add a model to worlds.js, register its interaction in stage.js, set its zoom in timeline.js, name the actionable Three.js group `interactive` for projected tap targets and choose its transition in transitions.js. Keep transforms a function of progress, including the return path.
3. Rebuild, run `npm test`, start `npm run preview` and run `npm run test:desk` in another terminal. Chrome with WebGL 2 is required for the interactive tests. Set JOURNEY_URL to override the local base URL. Run `npm run test:browser` separately to check the original bicycle journey.

Bodoni Moda is distributed under the SIL Open Font License. Three.js is distributed under the MIT license. Their notices are in credits/Bodoni-Moda.txt and credits/Three.txt. The desk illustrations were generated for this project and the audio is synthesized in the browser.
