// Adds a few fake trainings to the Personal Trainer API for testing.
// Trainings are linked to existing customers, so run seedCustomers.mjs first if the API has none.
// Run with: node scripts/seedTrainings.mjs
import { readFileSync } from "node:fs";

const env = readFileSync(new URL("../.env", import.meta.url), "utf8");
const API_URL = env.match(/VITE_API_URL=(.*)/)[1].trim();

const customersRes = await fetch(API_URL + "customers");
const customers = (await customersRes.json())._embedded?.customers ?? [];

if (customers.length === 0) {
    console.error("No customers found. Run seedCustomers.mjs first.");
    process.exit(1);
}

const daysFromNow = (days, hour) => {
    const d = new Date();
    d.setDate(d.getDate() + days);
    d.setHours(hour, 0, 0, 0);
    return d.toISOString();
};

const trainings = [
    { date: daysFromNow(1, 9), activity: "Spinning", duration: 45 },
    { date: daysFromNow(2, 17), activity: "Gym training", duration: 60 },
    { date: daysFromNow(3, 12), activity: "Yoga", duration: 75 },
    { date: daysFromNow(4, 18), activity: "Boxing", duration: 50 },
    { date: daysFromNow(5, 8), activity: "Running", duration: 30 },
];

for (const [i, t] of trainings.entries()) {
    const customer = customers[i % customers.length];
    const body = { ...t, customer: customer._links.self.href };
    const res = await fetch(API_URL + "trainings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
    });
    const json = await res.json().catch(() => null);
    console.log(res.status, t.activity, "->", customer.firstname, customer.lastname, json?._links?.self?.href ?? "");
}
