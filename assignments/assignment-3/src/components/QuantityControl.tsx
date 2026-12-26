import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

export default function QuantityControl({ product }: { product: Product }) {
  const { addToCart, decrementQuantity, getProductCount } = useCart();
  const count = getProductCount(product.id);
  return (
    <View style={styles.control}>
      {count > 0 && (
        <>
          <Pressable accessibilityRole="button" accessibilityLabel={`Decrease ${product.name}`}
            onPress={() => decrementQuantity(product.id)} style={styles.button}>
            <Text style={styles.symbol}>−</Text>
          </Pressable>
          <Text accessibilityLiveRegion="polite" style={styles.count}>{count}</Text>
        </>
      )}
      <Pressable accessibilityRole="button"
        accessibilityLabel={`${count ? 'Increase' : 'Add'} ${product.name}`}
        onPress={() => addToCart(product)} style={[styles.button, !count && styles.add]}>
        <Text style={count ? styles.symbol : styles.count}>{count ? '+' : 'ADD'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  control: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.mint, borderRadius: 12, minWidth: 108,
  },
  button: { minWidth: 44, minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  add: { flex: 1 },
  count: { color: colors.green, fontSize: 15, fontWeight: '800' },
  symbol: { color: colors.green, fontSize: 23, fontWeight: '600' },
});
