import fs from 'node:fs';
import path from 'node:path';
import { load } from 'js-yaml';

// All site content lives in src/data/cv.yaml.
export const cv = load(
  fs.readFileSync(path.join(process.cwd(), 'src/data/cv.yaml'), 'utf8')
);
