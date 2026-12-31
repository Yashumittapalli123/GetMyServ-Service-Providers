# Manual test cases

Start the app with `npm start`. Use a fresh browser session and reload the home page before each UI case. These are reproducible manual steps. Automated checks were run separately.

| ID | Action | Expected result |
| --- | --- | --- |
| TC01 | Open the home page at desktop width, then resize to 390 px. | The count is 10. All ten cards remain accessible. Three columns at 1280 px become one at 390 px without horizontal scrolling. |
| TC02 | Type two spaces, then `mUmBaI`, then two more spaces. | Only FreshNest and Pipe Patrol appear. The count is 2. |
| TC03 | Enter `Hyderabad`, select Electrical, then choose All services. | The count goes from 3 to 1 and back to 3. BrightWire is the only electrical result. The city search remains active. |
| TC04 | Choose Electrical and enter `Chennai`. Click Show all providers. | The empty state shows zero matches. Reset clears both controls and restores all ten cards. |
| TC05 | In Postman, send List providers. Inspect the status, Content-Type and JSON body. | HTTP 200, application/json and 10 unique IDs. Each object includes name, category, city, rating, reviews, price and services. |

## BUG-01 — Pasted city names with surrounding spaces hide valid matches

**Status** Fixed and retested in Chrome on Windows. **Severity** Medium. Affected users could remove spaces manually.

**Steps** Open All services with Saved off. Search for `Mumbai`. Add two spaces at each end of the input.

**Expected** FreshNest and Pipe Patrol remain visible.

**Observed before the fix** The result count fell from two to zero. A Chrome automation check reproduced the failure.

**Cause and fix** The search converted input to lowercase but included surrounding whitespace in the substring comparison. The filter now calls `trim()` before lowercasing.

**Verification** The same Chrome check returned two results after rebuilding. The regression test in `providers.test.js` also checks a padded mixed-case city with a category and whitespace-only input.
