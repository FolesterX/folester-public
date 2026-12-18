import { FolesterClient } from "../src/index.js";

const client = new FolesterClient({ baseUrl: process.env.FOLESTER_API_BASE_URL ?? "https://folester.xyz" });
try {
  const leaderboard = await client.getMarketsLeaderboard();
  console.log(leaderboard);
} catch (error) {
  console.error(error.name, error.status, error.code, error.message);
  process.exitCode = 1;
}
