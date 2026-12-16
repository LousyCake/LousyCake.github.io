// The water's backdrop, painted off the main thread (see light.ts). The page sends the
// canvas once (transferControlToOffscreen), its size when it changes, and a small state
// for each frame of light; baked frames (no GPU) come back as an image.
import { LightPainter, type LightState } from './light';

let canvas: OffscreenCanvas | null = null;
let ctx: OffscreenCanvasRenderingContext2D | null = null;
const painter = new LightPainter();

type Msg =
  | { type: 'init'; canvas: OffscreenCanvas; w: number; h: number }
  | { type: 'size'; w: number; h: number }
  | { type: 'draw'; state: LightState; bake: boolean };

self.onmessage = async (e: MessageEvent<Msg>) => {
  const m = e.data;
  if (m.type === 'init') {
    canvas = m.canvas;
    canvas.width = m.w;
    canvas.height = m.h;
    ctx = canvas.getContext('2d');
  } else if (m.type === 'size' && canvas) {
    canvas.width = m.w;
    canvas.height = m.h;
  } else if (m.type === 'draw' && canvas && ctx) {
    const t0 = performance.now();
    painter.draw(ctx, canvas.width, canvas.height, m.state);
    const ms = performance.now() - t0;
    if (m.bake) {
      const blob = await canvas.convertToBlob({ type: 'image/png' });
      (self as unknown as Worker).postMessage({ type: 'baked', blob, ms });
    } else (self as unknown as Worker).postMessage({ type: 'drawn', ms });
  }
};
