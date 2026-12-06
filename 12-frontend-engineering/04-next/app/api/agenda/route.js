import { activities } from '../../data.mjs';

export function GET() {
  return Response.json(activities);
}
