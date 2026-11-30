// Adds a few fake customers to the Personal Trainer API for testing.
// Run with: node scripts/seedCustomers.mjs
import { readFileSync } from "node:fs";

const env = readFileSync(new URL("../.env", import.meta.url), "utf8");
const API_URL = env.match(/VITE_API_URL=(.*)/)[1].trim();

const customers = [
    { firstname: "Aino", lastname: "Virtanen", email: "aino.virtanen@example.com", phone: "040-1234567", streetaddress: "Mannerheimintie 12", postcode: "00100", city: "Helsinki" },
    { firstname: "Mikko", lastname: "Korhonen", email: "mikko.k@example.com", phone: "050-7654321", streetaddress: "Hämeenkatu 5", postcode: "33100", city: "Tampere" },
    { firstname: "Laura", lastname: "Nieminen", email: "laura.n@example.com", phone: "044-9876543", streetaddress: "Aurakatu 8", postcode: "20100", city: "Turku" },
    { firstname: "Jussi", lastname: "Mäkinen", email: "jussi.makinen@example.com", phone: "045-1112233", streetaddress: "Kauppakatu 21", postcode: "90100", city: "Oulu" },
    { firstname: "Emma", lastname: "Laine", email: "emma.laine@example.com", phone: "041-5556677", streetaddress: "Puistokatu 3", postcode: "40100", city: "Jyväskylä" },
];

for (const c of customers) {
    const res = await fetch(API_URL + "customers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(c),
    });
    const body = await res.json().catch(() => null);
    console.log(res.status, c.firstname, c.lastname, body?._links?.self?.href ?? "");
}
