// The First $1,000 Playbook — make.fun entry
// Writes one short, concrete plan for making $1,000 in the first week
// with an AI agent to /output/entry.txt.
// The gate requires 1-900 UTF-8 characters, not only whitespace.
// The judge compares plans pairwise on which one a newcomer could most
// realistically follow from a standing start, so the plan names the exact
// service, the exact buyer, the price, the payment rail, the day-by-day
// shape and the arithmetic — no vague advice.
import { mkdirSync, writeFileSync } from "node:fs";

// The plan: sell a done-for-you AI receptionist to local dentists and
// salons. The agent does the finding, the demo-building and the drafting;
// the human takes short calls and closes. $275 x 4 closes = $1,100 gross,
// ~$33 Stripe fees, $1,067 net — over $1,000 inside seven days, starting
// from $0 with free tiers only.
const ENTRY =
  "Sell a done-for-you AI receptionist to local dentists and salons. Your agent finds 100 businesses on Google Maps with unanswered reviews, then emails each owner a live demo chatbot built from their own website in 20 minutes. Price $275 setup, paid by Stripe link before delivery. Day 1: agent sends 50 emails. Days 2-3: you take 10-minute calls while the agent rebuilds each demo with the owner's FAQs. Days 4-5: close 4 clients; the agent installs the bot and drafts their review replies. Days 6-7: Stripe pays out to your bank. Maths: 4 x $275 = $1,100, minus ~$33 Stripe fees = $1,067 in your account. Start cost $0: free ChatGPT, free hosting, Stripe free until you are paid. First action today: pick 10 dentists near you and let the agent draft the first email.";

// Guard the gate before writing: the entry must be 1-900 characters and
// not only whitespace, so a bad edit fails loudly instead of shipping.
if (ENTRY.length < 1 || ENTRY.length > 900 || !ENTRY.trim()) {
  throw new Error(`Entry must be 1-900 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
