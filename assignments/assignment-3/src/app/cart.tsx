import { Stack } from 'expo-router';
import { Text, View } from 'react-native';

import { useCart } from '@/context/CartContext';

export default function CartScreen() {
  const { totalItems, totalAmount } = useCart();
  return (
    <View style={{ padding: 24 }}>
      <Stack.Screen options={{ title: 'Your cart' }} />
      <Text>{totalItems} selected · ₹{totalAmount.toFixed(2)}</Text>
    </View>
  );
}
