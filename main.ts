import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines = [
  "Cold Email Formula Any Sales Team Can Send",
  "Subject: quick idea for [Company]",
  "Hi [Name] — noticed [specific trigger: new hire / expansion / post]. Teams like yours usually lose [pain] to [cause]. We helped [similar company] fix it in [timeframe], [result].",
  "Worth a 15-minute look Thursday? If not, reply 'no' and I'll close the loop.",
  "— [You]",
  "Rules: one trigger, one pain, one proof, one ask. Under 75 words. Personalize the first line or don't send it. Follow up twice: day 3 with a new angle, day 10 with a polite breakup. Never fake a 'Re:' — trust is the whole product.",
];

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
