import { router, Stack, useFocusEffect, useNavigation } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { identity } from '@/auth/identity';
import { colors } from '@/constants/theme';
import { getSupabase } from '../../utils/supabase';

type Profile =
  | { status: 'checking' }
  | { status: 'error'; message: string; signIn?: boolean }
  | { status: 'verified'; details: ReturnType<typeof identity> };

const offline: Profile = { status: 'error', message: 'Could not verify your profile. Check your connection.' };

export default function ProfileScreen() {
  const [profile, setProfile] = useState<Profile>({ status: 'checking' });
  const navigation = useNavigation();
  const logoutPending = useRef(false);
  const [leaving, setLeaving] = useState(false);
  const [logoutError, setLogoutError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useFocusEffect(useCallback(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    setLogoutError(false);
    setProfile({ status: 'checking' });

    async function verify() {
      let client;
      try {
        client = getSupabase();
      } catch {
        setProfile({ status: 'error', message: 'Set the Supabase project URL and publishable key to access your profile.' });
        return;
      }
      try {
        const { data: listener } = client.auth.onAuthStateChange((event) => {
          if (!active || (logoutPending.current && event === 'SIGNED_OUT')) return;
          if (event === 'SIGNED_OUT' || event === 'SIGNED_IN' || event === 'USER_UPDATED') {
            setProfile({ status: 'checking' });
            setAttempt(value => value + 1);
          }
        });
        unsubscribe = () => listener.subscription.unsubscribe();
        const session = await client.auth.getSession();
        if (!active) return;
        if (!session.error && !session.data.session) {
          router.replace('/signup');
          return;
        }
        if (session.error) throw session.error;
        const { data, error } = await client.auth.getUser();
        if (!active) return;
        if (error) throw error;
        if (data.user.id !== session.data.session?.user.id) {
          router.replace('/signup');
          return;
        }
        setProfile({ status: 'verified', details: identity(data.user) });
      } catch (error) {
        if (!active) return;
        const status = error instanceof Error && 'status' in error ? error.status : undefined;
        setProfile(status === 401 || status === 403 || status === 400
          ? { status: 'error', message: 'Your session is no longer valid.', signIn: true }
          : attempt > 0 ? { status: 'error', message: 'Still unable to verify your profile. Try again when connected.' } : offline);
      }
    }
    void verify();
    return () => {
      active = false;
      unsubscribe?.();
      setProfile({ status: 'checking' });
    };
  }, [attempt]));

  async function logout() {
    if (logoutPending.current) return;
    logoutPending.current = true;
    setLeaving(true);
    setLogoutError(false);
    try {
      const { error } = await getSupabase().auth.signOut({ scope: 'local' });
      if (error) throw error;
      // The root SIGNED_OUT listener also clears the basket on session expiry.
      setProfile({ status: 'checking' });
      if (navigation.isFocused()) router.replace('/signup');
    } catch {
      setLogoutError(true);
    } finally {
      logoutPending.current = false;
      setLeaving(false);
    }
  }

  return (
    <SafeAreaView style={styles.screen} edges={['left', 'right', 'bottom']}>
      <Stack.Screen options={{ title: 'Profile' }} />
      <ScrollView contentContainerStyle={styles.content}>
        {profile.status === 'checking' && (
          <ActivityIndicator accessibilityLabel="Checking account" color={colors.green} />
        )}
        {profile.status === 'verified' && (
          <View style={styles.card}>
            <View style={styles.avatar}>
              <Text style={styles.initials}>{profile.details.initials}</Text>
            </View>
            <Text accessibilityRole="header" style={styles.name}>{profile.details.name}</Text>
            <Text style={styles.email}>{profile.details.email}</Text>
            <Text style={styles.joined}>Joined · {profile.details.joined}</Text>
          </View>
        )}
        {profile.status === 'error' && (
          <>
            <Text accessibilityRole="alert" style={styles.error}>{profile.message}</Text>
            <Pressable accessibilityRole="button" style={styles.action}
              onPress={() => profile.signIn ? router.replace('/signup') : setAttempt(value => value + 1)}>
              <Text style={styles.label}>{profile.signIn ? 'Sign In' : 'Retry'}</Text>
            </Pressable>
          </>
        )}
        {profile.status === 'verified' && (
          <>
            {logoutError && <Text accessibilityRole="alert" style={styles.error}>Could not sign out. Please try again.</Text>}
            <Pressable disabled={leaving} accessibilityRole="button" style={styles.action} onPress={logout}>
              <Text style={styles.label}>{leaving ? 'Signing out…' : 'Sign Out'}</Text>
            </Pressable>
          </>
        )}
        <Pressable accessibilityRole="button" style={styles.action} onPress={() => router.dismissTo('/')}>
          <Text style={styles.label}>Back to Home</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { padding: 20, gap: 16, width: '100%', maxWidth: 480, alignSelf: 'center' },
  card: {
    backgroundColor: colors.surface, borderRadius: 22, padding: 24, gap: 8,
    borderColor: colors.line, borderWidth: 1, alignItems: 'center',
  },
  avatar: { backgroundColor: colors.green, borderRadius: 37, width: 74, height: 74, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  initials: { color: colors.mintAccent, fontSize: 26, fontWeight: '800' },
  name: { color: colors.ink, fontSize: 25, textAlign: 'center', fontWeight: '800' },
  email: { color: colors.ink, fontSize: 16, textAlign: 'center' },
  joined: { color: colors.muted, fontSize: 15, marginTop: 12 },
  action: { borderRadius: 14, backgroundColor: colors.mint, padding: 16, alignItems: 'center' },
  label: { fontSize: 16, fontWeight: '700', color: colors.green },
  error: { color: '#963C28', fontSize: 16 },
});
