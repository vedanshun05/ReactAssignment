import type { ImageSourcePropType } from 'react-native';

// Metro needs each bundled image path to be a literal.
export const catalogImages: Record<string, ImageSourcePropType | undefined> = {
  'lecture-supplies': require('../../assets/catalog/lecture-supplies.jpg'),
  'between-class-snacks': require('../../assets/catalog/between-class-snacks.jpg'),
  'study-desk': require('../../assets/catalog/study-desk.jpg'),
  'refill-essentials': require('../../assets/catalog/refill-essentials.jpg'),
  'ruled-notebook': require('../../assets/catalog/ruled-notebook.jpg'),
  'gel-pens': require('../../assets/catalog/gel-pens.jpg'),
  'roasted-chana': require('../../assets/catalog/roasted-chana.jpg'),
  'peanut-chikki': require('../../assets/catalog/peanut-chikki.jpg'),
  'index-cards': require('../../assets/catalog/index-cards.jpg'),
  'sticky-tabs': require('../../assets/catalog/sticky-tabs.jpg'),
  'steel-bottle': require('../../assets/catalog/steel-bottle.jpg'),
  'bottle-brush': require('../../assets/catalog/bottle-brush.jpg'),
};
