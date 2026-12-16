# Lab 05 · Homework
Use Node 22.12+ and run npm ci in server and web/lab5-ex01. Run npm run dev in the web directory and open /homework. The default preview uses local fixtures. Opt into live mode with VITE_REELS_API=true, CHAT_ENABLED=true and the Firebase, Pusher and MongoDB settings in both .env.example files. Use a fresh lab replica set. Run npm run seed then npm start from server. The API uses Firebase Admin application default credentials. Keep private credentials outside Git.

## Project rules
Reuse React state, CSS, Express, Mongoose and the existing browser-tool hook. Use public fixtures for classroom demonstrations. Require explicit confirmation before staging an appeal. Keep each feature in its own commit.

## TASK_DECOMPOSITION and Codex prompts
1. Inspect the existing exercise branch. Plan three independent deliverables with testable acceptance criteria. Preserve existing exercise routes and isolate optional services.
2. HW1. Build a player and stage filter over the reel feed. Display sample frame rate, angle and clock offset. Reject a repeated signature even under concurrent requests. Verify a single increment with a MongoDB replica set and test missing credentials.
3. HW2. Register queryEvidenceTelemetry, compareBanTimeline and draftCommunityAppeal with strict input validation. Expose the same operations through accessible UI. Require approval before staging a local draft. Test cancellation, invalid IDs and unknown timeline data.
4. HW3. Reuse authenticated private channels for two rooms. Use a responsive drawer at 600px. Verify room isolation, subscription cleanup and behavior across 20 messages. Identify which checks require live credentials.
5. Capture real browser screenshots at desktop and mobile widths. Run the build and tests. Document actual failures with before/after evidence. Publish the work to the homework branch and reference it in the report.

## Verification
Run npm test in server and npm run test:unit, npm test and npm run build in web/lab5-ex01. Point PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH to an installed Chromium executable if needed. MongoDB 7.0.24 ran with --nounixsocket in the test environment. Browser protocol tests use intercepted WebSockets and a WebMCP test double. The local chat preview lives only until navigation. Live OAuth, provider delivery, official evidence timestamps, measured 60 fps, Lighthouse and a public deployment require separate verification. HW1 uses the existing synthetic trace video and sample players. The timeline comparison returns an unavailable result when evidence timestamps are absent. See AI_FAILURE_AUDIT.md for three verified regressions.
