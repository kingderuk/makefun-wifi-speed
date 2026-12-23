// Wi-Fi Speed Right Now: one word for the connection, then the
// punchy note behind it. One short line to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Dial-up's ghost \u2014 buffering since the router " +
  "blinked twice.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
