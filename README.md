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

## Small Hours film preview

Open `/film/` on the preview server. Scroll in either direction, use the timeline or press Autoplay. Space toggles playback when the page itself has focus. Scenes gives each chapter a shareable address such as `/film/#airport`. The titles button lets you see the photography on its own. Read story opens all 21 source stories. Reduced motion and script-free visits start in that edition.

The silent 26.5-second film combines three image-to-video shots created with Google Gemini from this project's desk, airport and lab artwork in [The Impossible Desk](https://github.com/marktopper/journey.marktopper.com/pull/2). The settings and figures are fictional visualizations. The first shot supplies two chapters. A one-second dissolve connects the keyboard to the terminal. The camera passes behind a column 7.5 seconds into the airport shot, where a 0.75-second lateral reveal introduces the lab.

The final 1280 × 720, 24 fps H.264 file and chapter thumbnails live in `public/film`. The build needs no generation service. To extend the film, edit the master offline, export a silent MP4 with short keyframe intervals (10 frames here), no B frames and fast start, and export each thumbnail as a JPEG named for its scene. Update the duration, scene times and story assignments in `src/film/edit.js`. The typeface is Bodoni Moda under the SIL Open Font License, included in `credits/Bodoni-Moda.txt`.

After building, run `npm test`. With the preview running and Chrome installed, run `node tests/film-browser.mjs`. Set `FILM_URL` to the full local film URL if using a different port.
