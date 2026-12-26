import { router, Stack } from 'expo-router';
import { useState } from 'react';
import { FlatList, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import QuantityControl from '@/components/QuantityControl';
import { colors } from '@/constants/theme';
import { lineAmount } from '@/context/cart';
import { useCart } from '@/context/CartContext';
import type { CartItem } from '@/types/cart';

function CartRow({ item }: { item: CartItem }) {
  const { product } = item;
  const { removeFromCart } = useCart();
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image accessible={false} source={{ uri: product.image }} style={styles.image} />
        <View style={styles.details}>
          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.muted}>{product.quantity} · ₹{product.price.toFixed(2)} each</Text>
          <Text style={styles.name}>₹{lineAmount(item).toFixed(2)}</Text>
        </View>
      </View>
      <View style={styles.row}>
        <Pressable accessibilityRole="button" accessibilityLabel={`Remove ${product.name}`}
          onPress={() => removeFromCart(product.id)} style={styles.action}>
          <Text style={styles.remove}>Remove</Text>
        </Pressable>
        <QuantityControl product={product} />
      </View>
    </View>
  );
}

export default function CartScreen() {
  const { cartItems, clearCart, totalAmount, totalItems } = useCart();
  const [confirming, setConfirming] = useState(false);
  return (
    <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.screen}>
      <Stack.Screen options={{ title: 'Your cart' }} />
      {cartItems.length ? (
        <>
          <FlatList
            data={cartItems}
            keyExtractor={item => item.product.id}
            renderItem={({ item }) => <CartRow item={item} />}
            contentContainerStyle={styles.list}
          />
          <View style={styles.footer}>
            <View style={styles.row}>
              <Text style={styles.name}>{totalItems} {totalItems === 1 ? 'item' : 'items'}</Text>
              <Text accessibilityLiveRegion="polite" style={styles.total}>₹{totalAmount.toFixed(2)}</Text>
            </View>
            {confirming ? (
              <>
                <Text accessibilityRole="alert" style={styles.muted}>Remove everything from your cart?</Text>
                <View style={styles.row}>
                  <Pressable accessibilityRole="button" onPress={() => setConfirming(false)} style={styles.action}>
                    <Text style={styles.name}>Cancel</Text>
                  </Pressable>
                  <Pressable accessibilityRole="button" onPress={() => {
                    clearCart();
                    setConfirming(false);
                  }} style={styles.action}>
                    <Text style={styles.remove}>Confirm Clear</Text>
                  </Pressable>
                </View>
              </>
            ) : (
              <Pressable accessibilityRole="button" style={styles.action} onPress={() => setConfirming(true)}>
                <Text style={styles.remove}>Clear Cart</Text>
              </Pressable>
            )}
          </View>
        </>
      ) : (
        <View style={styles.empty}>
          <Text accessibilityRole="header" style={styles.total}>Your cart is empty</Text>
          <Text style={styles.muted}>Pick up something for your next class.</Text>
          <Pressable accessibilityRole="button" style={styles.shop} onPress={() => router.dismissTo('/')}>
            <Text style={styles.shopLabel}>Start Shopping</Text>
          </Pressable>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, width: '100%', maxWidth: 640, alignSelf: 'center' },
  list: { gap: 12, padding: 16 },
  card: {
    padding: 14, gap: 12, backgroundColor: colors.surface,
    borderColor: colors.line, borderWidth: 1, borderRadius: 18,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    flexWrap: 'wrap', gap: 12,
  },
  details: { flex: 1, gap: 5 },
  image: { width: 74, height: 74, backgroundColor: colors.mint, borderRadius: 12 },
  name: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  muted: { color: colors.muted, fontSize: 14 },
  remove: { color: '#963C28', fontWeight: '700', fontSize: 15 },
  action: { minHeight: 44, justifyContent: 'center', alignSelf: 'center' },
  footer: { padding: 16, gap: 6, backgroundColor: colors.mint, borderTopLeftRadius: 22, borderTopRightRadius: 22 },
  total: { fontWeight: '800', fontSize: 24, color: colors.green },
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 20 },
  shop: { padding: 16, borderRadius: 14, backgroundColor: colors.green },
  shopLabel: { color: colors.surface, fontSize: 16, fontWeight: '700' },
});
