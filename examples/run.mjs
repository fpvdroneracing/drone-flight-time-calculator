// Run after building: npm install && npm run build && node examples/run.mjs
import { report } from "../dist/index.js";

const input = {"mode":"current","capacityMah":1300,"cells":6,"avgCurrentA":20};
for (const locale of ["en", "ro"]) {
  const r = report(input, locale);
  console.log(`\n${r.title}\n  input: ${JSON.stringify(input)}`);
  for (const row of r.rows) console.log(`  ${row.label}: ${row.value}`);
  for (const note of r.notes) console.log(`  Note: ${note}`);
  console.log(`  ${r.disclaimer}`);
}
