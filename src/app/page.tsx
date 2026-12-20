import { readFileSync } from "node:fs";
import { join } from "node:path";
import { LandingClient } from "./landing-client";

export default function HomePage() {
  const html = readFileSync(
    join(process.cwd(), "content", "landing-body.html"),
    "utf8",
  );

  return <LandingClient html={html} />;
}
