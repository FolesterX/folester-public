import { FolesterClient } from "../src/index.js";

const client = new FolesterClient({ baseUrl: process.env.FOLESTER_API_BASE_URL ?? "https://folester.xyz" });
const result = await client.getFrames({ sort: "hot" });
for (const frame of result?.frames ?? []) {
  console.log(`${frame.name ?? "Unnamed"} | price ${frame.price ?? "n/a"} | volume ${frame.volume ?? "n/a"}`);
}
