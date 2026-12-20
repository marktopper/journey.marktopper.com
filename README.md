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

## Experimental first-person ride

Choose **Ride in 3D** in the studio or during a chapter. The street fills the viewport. The corner icon also toggles browser fullscreen on supported devices. Scroll, swipe or use the keyboard to move. Choose **Story** to open the full chapter, links and detours. Escape or **Close story** returns to the street. **Classic view** switches back to the illustrated map at the same stop. Night, weather and radio use the existing controls.

Try these chapters. The gold action moves a little way down the street. **Rewind** goes back to the chapter entrance. Scrolling in either direction works too.

- **REMA 1000** (`/?view=3d#vigo`) follows a Vigo order from the checkout to the shopper.
- **Copenhagen Airport** (`/?view=3d#airport`) takes the cycle lane through departures. Watch the Oslo gate change and follow the second board inside.
- **GetPatched** (`/?view=3d#patches`) follows an illustrative Debian backport at a café. See the story for the 2027 plans.

The buildings, characters, transactions, displays and readings are fictional illustrations. The ride has no connection to live operations. The camera follows a guided route with gentler bends and a longer sightline. Look for seasonal eggs in classic or reading mode. The illustrated map remains the default. WebGL 2 is required only for 3D. Reduced motion and Read mode keep the static story.

The renderer in src/city/pov loads on demand. The same route coordinate drives the cyclist and perspective camera. road.js converts it to metres. city.js batches the waterfront in blocks. landmarks.js handles the railway, plane and street details. To extend the route, add the short contribution and optional action to src/city/projects.js. Register the scene in work.js and return a function of distance from the chapter entrance to animate its parts in both directions. The model geometry is generated locally. Three.js is distributed under the MIT license in credits/Three.txt.

Run `npm run test:pov` against the local production preview using Chrome with WebGL 2. To exercise a hosted build, set JOURNEY_URL to its base URL.
