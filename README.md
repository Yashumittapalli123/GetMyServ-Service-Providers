# Service Providers

A React directory of ten fictional home-service businesses in five Indian cities. The names, prices and reviews are sample data.

## Run locally

Use Node.js 24.2+ and npm. Tested with Node 24.13.0 on Windows.

```sh
npm ci
npm start
```

Open http://127.0.0.1:3000. Run `npm test` in a second terminal. Node may print a warning for its built-in SQLite module. No external database or credentials are needed.

## How it works

- `server.js` serves the bundled React page and the JSON API on one origin. Restart npm start after editing the source.
- `src/providers.js` seeds an in-memory SQLite database on startup. The API reads from it in ID order.
- `src/app.jsx` fetches the list once. For ten records, filtering locally avoids a request per keystroke. Recommended keeps the API order. Saved IDs persist in local storage when available.
- `src/filter.js` matches a substring of the provider name, city or category. A selected category must also match.
- `city-counts.sql` runs against the same schema in `providers.test.js`. Expected counts are Hyderabad 3, Bengaluru 2, Mumbai 2, Pune 2 and Chennai 1.

## API

`GET /api/providers` returns HTTP 200 and an array of ten objects. Example first item

```json
{
  "id": 1,
  "name": "FlowFix Plumbing",
  "category": "Plumbing",
  "city": "Hyderabad",
  "rating": 4.9,
  "reviews": 128,
  "price": 349,
  "services": "Leak repairs, tap installation and drain cleaning"
}
```

Price is the starting amount in INR. Unsupported methods return 405 and unknown GET routes return 404.

Import `Providers.postman_collection.json` into Postman while the server is running. Send both requests to inspect the results and run the assertions. See [TESTING.md](TESTING.md) for the manual cases and bug report.

## AI disclosure

OpenAI Codex generated the initial implementation, fictional sample data, illustration, SQL, tests and documentation. It also ran automated browser and API checks, fixed the search issue and prepared a captioned demo.
