import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { useEffect } from 'react';
import { AppState, Platform, type AppStateStatus } from 'react-native';

import { CartProvider, useCart } from '@/context/CartContext';
import { getSupabase } from '../../utils/supabase';
import { colors } from '@/constants/theme';

export const unstable_settings = {
  anchor: '(tabs)',
};

function SessionLifecycle() {
  const { clearCart } = useCart();
  useEffect(() => {
    let client;
    try {
      client = getSupabase();
    } catch {
      // Each screen supplies its own missing-configuration message.
      return;
    }
    const { auth } = client;
    let shopper: string | undefined;
    const { data } = auth.onAuthStateChange((event, session) => {
      const next = session?.user.id;
      if (event === 'SIGNED_OUT' || (shopper && next !== shopper)) clearCart();
      shopper = next;
    });
    const updateRefresh = (state: AppStateStatus) => {
      if (state === 'active') void auth.startAutoRefresh();
      else void auth.stopAutoRefresh();
    };
    if (Platform.OS !== 'web') updateRefresh(AppState.currentState);
    const listener = Platform.OS !== 'web' ? AppState.addEventListener('change', updateRefresh) : undefined;
    return () => {
      data.subscription.unsubscribe();
      listener?.remove();
      if (listener) void auth.stopAutoRefresh();
    };
  }, [clearCart]);
  return null;
}

export default function RootLayout() {
  return (
    <CartProvider>
      <SessionLifecycle />
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          contentStyle: { backgroundColor: colors.background },
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.green,
          headerShadowVisible: false,
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </CartProvider>
  );
}
