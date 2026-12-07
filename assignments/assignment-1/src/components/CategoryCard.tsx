import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { catalogImages } from '@/data/catalog-images';
import type { Category } from '@/data/categories';

type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

export default function CategoryCard({ category, onPress }: CategoryCardProps) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={category.name}
      onPress={() => onPress(category)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.imageFrame}>
        <Image source={catalogImages[category.image]} style={styles.image} />
      </View>
      <View style={styles.caption}>
        <Text style={styles.name}>{category.name}</Text>
        <Text accessible={false} style={styles.arrow}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '48.5%',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  pressed: {
    opacity: 0.75,
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 1.45,
    backgroundColor: colors.mint,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  caption: {
    minHeight: 51,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 7,
    flex: 1,
  },
  name: {
    flex: 1,
    color: colors.ink,
    fontSize: 14,
    fontWeight: '700',
  },
  arrow: {
    color: colors.green,
    fontSize: 21,
  },
});
