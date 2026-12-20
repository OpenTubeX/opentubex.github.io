import markdown from '../content/extra-features.md?raw';
import { getHeadings } from '../content/extra-features.md';
import { parseFeatureCatalog } from '../lib/feature-catalog';

export const featureCategories = parseFeatureCatalog(markdown, getHeadings());
export const featureCount = featureCategories.reduce((total, category) => total + category.features.length, 0);
