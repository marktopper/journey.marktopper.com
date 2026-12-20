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

## City in Motion

Open `/metropolis/` to follow Mark through a fictional Copenhagen. The root route still hosts the bicycle ride. The new route has eleven chapters, with all 21 source stories and public links in Project and the reading edition at `/metropolis/?read`.

Scroll or swipe in either direction to move. The route switches between walking, running, cycling, driving and flying at fixed handoffs. Autoplay follows the same path. Wheel, swipe or keyboard navigation returns control to you. Use the map or the arrow buttons for chapter navigation. Use the contextual button to enter and interact. The **E** shortcut works when focus is on a control inside the city, such as Next or Project.

- In `/metropolis/#vigo`, collect order 42.
- In `/metropolis/#patches`, review the café’s illustrative backport.
- In `/metropolis/#eupry`, check the lab reading.

The places, ads, travel and sample records are illustrations. Nothing is submitted. The browser builds the models from geometry in `src/metropolis`. Edit the route and chapter copy in `story.js`, vehicles in `travel.js`, architecture in `streets.js` and interiors in `venues.js`. Motion preferences and WebGL loss switch to HTML reading mode.

Run `npm ci`, `npm run build`, `npm test` and `npm run preview`. From another terminal run `npm run test:preview` with Chrome installed. Set JOURNEY_URL for a different local port. Three.js is distributed under the MIT license. See credits/Three.txt.
