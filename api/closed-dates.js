// Lets the order form ask which dates are closed (the list lives in lib/closed-dates.js).
import { expandClosedDates } from '../lib/closed-dates.js';

export default function handler(req, res) {
  res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=60');
  res.status(200).json({ closed: expandClosedDates() });
}
