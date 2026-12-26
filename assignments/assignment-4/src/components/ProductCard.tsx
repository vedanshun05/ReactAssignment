import QuantityControl from './QuantityControl';
import { Image, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.imageFrame}>
        <Image accessible={false} source={{ uri: product.image }} style={styles.image} />
      </View>
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>{product.name}</Text>
        <Text style={styles.quantity}>{product.quantity}</Text>
        <Text style={styles.price}>₹{product.price.toFixed(2)}</Text>
        <QuantityControl product={product} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.line,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  imageFrame: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: colors.mint,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  info: {
    flex: 1,
    gap: 5,
    padding: 8,
  },
  name: {
    color: colors.ink,
    fontSize: 15,
    fontWeight: '800',
    lineHeight: 20,
  },
  quantity: {
    color: colors.muted,
    fontSize: 13,
    flex: 1,
  },
  price: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: '800',
  },
});
