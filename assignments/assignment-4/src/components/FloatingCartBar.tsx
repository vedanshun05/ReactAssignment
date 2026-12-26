import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { useCart } from '@/context/CartContext';

export default function FloatingCartBar() {
  const { totalItems, totalAmount } = useCart();
  if (!totalItems) return null;

  const units = `${totalItems} ${totalItems === 1 ? 'item' : 'items'}`;
  const amount = `₹${totalAmount.toFixed(2)}`;
  return (
    <View style={styles.container}>
      <Pressable accessibilityRole="button" accessibilityLabel={`View Cart, ${units}, ${amount}`}
        onPress={() => router.push('/cart')} style={styles.bar}>
        <View>
          <Text style={styles.items}>{units}</Text>
          <Text style={styles.amount}>{amount}</Text>
        </View>
        <Text style={styles.link}>View Cart  ›</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12, width: '100%', maxWidth: 640, alignSelf: 'center', marginTop: 'auto' },
  bar: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap',
    paddingHorizontal: 20, paddingVertical: 12, borderRadius: 18, backgroundColor: colors.green,
  },
  items: { color: colors.mintAccent, fontSize: 14, fontWeight: '600' },
  amount: { color: colors.surface, fontSize: 20, fontWeight: '800' },
  link: { color: colors.surface, fontSize: 16, fontWeight: '700' },
});
