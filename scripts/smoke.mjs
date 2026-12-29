// Smoke test: fetches key pages from a running site and checks they load.
// Usage: npm run build && npm start   (in one terminal)
//        npm run test:smoke           (in another; set SMOKE_URL to change the address)
const base = process.env.SMOKE_URL || "http://localhost:3000";

const checks = [
    { path: "/", status: 200, text: "Happy Homes" },
    { path: "/about", status: 200 },
    { path: "/blog", status: 200 },
    { path: "/contact", status: 200 },
    { path: "/events", status: 200, text: "Upcoming" },
    { path: "/privacy", status: 200 },
    { path: "/events/this-event-does-not-exist", status: 404 },
    { path: "/this-page-does-not-exist", status: 404 },
];

// Also check one real event page, picked from the events list so this still works
// if events are added, renamed or removed in the CMS.
try {
    const list = await (await fetch(`${base}/events`)).text();
    const slug = list.match(/href="\/events\/([a-z0-9-]+)"/)?.[1];
    if (slug) checks.push({ path: `/events/${slug}`, status: 200 });
    else console.log("note: no events listed, skipping the event page check");
} catch {
    // the /events check below reports the real problem
}

let failed = 0;
for (const check of checks) {
    try {
        const response = await fetch(base + check.path);
        const body = await response.text();
        const problems = [];
        if (response.status !== check.status) problems.push(`status ${response.status}, expected ${check.status}`);
        if (check.text && !body.includes(check.text)) problems.push(`page does not contain "${check.text}"`);
        if (/Application error|Internal Server Error/.test(body) && check.status === 200) problems.push("page shows an error");
        console.log(`${problems.length ? "FAIL" : "ok  "} ${check.path}${problems.length ? ` - ${problems.join("; ")}` : ""}`);
        if (problems.length) failed++;
    } catch (error) {
        console.log(`FAIL ${check.path} - ${error.message}`);
        failed++;
    }
}

if (failed) {
    console.error(`\n${failed} check(s) failed.`);
    process.exit(1);
}
console.log("\nAll smoke checks passed.");
