import { draw, drawings } from '../../../city/art/city.js';
import { themes } from '../../../seasons.js';

export function getStaticPaths() {
  const paths = Object.keys(drawings).map(layer => ({ params: { layer } }));
  for (const theme of themes) {
    // The bookshop carries the street kit's lamp trim and planter flowers.
    if (['blossom', 'autumn', 'constitution', 'christmas', 'new-year'].includes(theme)) {
      paths.push({ params: { layer: 'bookshop-' + theme } });
    }
    for (const layer of ['quays', 'foreground', 'motif', 'window']) {
      if (layer === 'window' && ['christmas', 'blossom', 'autumn'].includes(theme)) continue;
      paths.push({ params: { layer: layer + '-' + theme } });
    }
  }
  return paths;
}

export function GET({ params }) {
  const [name, ...theme] = params.layer.split('-');
  return new Response(draw(name, theme.join('-')), { headers: { 'Content-Type': 'image/svg+xml' } });
}
