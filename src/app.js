// The test application: lists trips.
const he = require('he');

const trips = () => [{ id: 1, name: 'Ridge loop' }, { id: 2, name: 'Lake & falls' }];

/** The page that lists the trips. */
const page = () => `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Trailhead test app</title>
<h1>Trailhead test app</h1>
<ul>
${trips().map((t) => `<li>${he.encode(t.name)}</li>`).join('\n')}
</ul>
</html>
`;

module.exports = { trips, page };
