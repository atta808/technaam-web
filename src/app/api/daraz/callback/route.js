// Registration-stage endpoint only. Never accept or exchange authorization codes
// until the authenticated seller flow and state validation are implemented.
export const dynamic = 'force-dynamic';

export function GET(request) {
  const params = new URL(request.url).searchParams;
  const headers = {
    'Cache-Control': 'no-store',
    'Referrer-Policy': 'no-referrer',
    'X-Content-Type-Options': 'nosniff',
  };
  if ([...params.keys()].length !== 0) {
    return Response.json({ error: 'Authorization is not enabled.' }, { status: 400, headers });
  }
  return Response.json({
    application: 'TechNaam Business Manager',
    status: 'registration_only',
    authorizationEnabled: false,
  }, { headers });
}
