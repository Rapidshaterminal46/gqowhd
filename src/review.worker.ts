// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { computeReview } from './engine';
import type { ReviewSpec } from './types';
self.onmessage = (event: MessageEvent<ReviewSpec>) => {
  try { self.postMessage({ ok: true, result: computeReview(event.data) }); }
  catch (error) { self.postMessage({ ok: false, error: error instanceof Error ? error.message : 'Calculation failed. Check the data and try again.' }); }
};
