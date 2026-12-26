import { router, Stack, useNavigation } from 'expo-router';
import { useRef, useState } from 'react';
import {
  ActivityIndicator, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet,
  Text, TextInput, View, type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { getSupabase } from '../../utils/supabase';
import { validate } from '@/auth/form';
import { colors } from '@/constants/theme';

function Field({ label, ...props }: TextInputProps & { label: string }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput accessibilityLabel={label} style={styles.input} autoCapitalize="none"
        autoCorrect={false} {...props} />
    </View>
  );
}

export default function SignupScreen() {
  const [signup, setSignup] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  function clearSensitiveFields() {
    setPassword('');
    setConfirmation('');
    setError('');
    setNotice('');
  }

  const navigation = useNavigation();
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);

  async function submit() {
    if (submitting.current) return;
    const problem = validate({ signup, name, email, password, confirmation });
    setNotice('');
    setError(problem ?? '');
    if (problem) return;

    submitting.current = true;
    setPending(true);
    try {
      let client;
      try {
        client = getSupabase();
      } catch {
        setError('Account access needs the Supabase project URL and publishable key.');
        return;
      }
      const credentials = { email: email.trim(), password };
      const { data, error: failure } = signup
        ? await client.auth.signUp({ ...credentials, options: { data: { full_name: name.trim() } } })
        : await client.auth.signInWithPassword(credentials);
      if (!navigation.isFocused()) return;
      if (failure) {
        if (!failure.status || failure.status >= 500) {
          setError('Cannot reach the account service. Check your connection and try again.');
        } else if (failure.status === 429) {
          setError('Too many attempts. Please try again later.');
        } else {
          setError(signup ? 'Could not create an account. Check your details or sign in.' : 'Incorrect email or password.');
        }
        return;
      }
      clearSensitiveFields();
      if (!data.session) {
        setNotice(signup ? 'Check your email to confirm your account, then sign in.' : 'No active session. Please sign in again.');
        return;
      }
      router.replace('/profile');
    } catch {
      setError('Cannot reach the account service. Check your connection and try again.');
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.screen}>
      <Stack.Screen options={{ title: 'Account', headerBackTitle: 'Back' }} />
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.brand}>CampusStore</Text>
          <Text accessibilityRole="header" style={styles.title}>{signup ? 'Create your account' : 'Welcome back'}</Text>
          {signup && <Field editable={!pending} label="Full name" autoComplete="name" autoCapitalize="words" value={name} onChangeText={setName} />}
          <Field editable={!pending} label="Email" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Field editable={!pending} label="Password" autoComplete={signup ? 'new-password' : 'current-password'}
            secureTextEntry value={password} onChangeText={setPassword} onSubmitEditing={signup ? undefined : submit} />
          {signup && (
            <Field editable={!pending} label="Confirm password" autoComplete="new-password" secureTextEntry
              value={confirmation} onChangeText={setConfirmation} onSubmitEditing={submit} />
          )}
          {error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
          {notice && <Text accessibilityLiveRegion="polite" style={styles.label}>{notice}</Text>}
          <Pressable disabled={pending} accessibilityState={{ busy: pending }} accessibilityRole="button" style={styles.primary} onPress={submit}>
            {pending ? <ActivityIndicator color={colors.surface} /> : <Text style={styles.primaryLabel}>{signup ? 'Create Account' : 'Sign In'}</Text>}
          </Pressable>
          <Pressable disabled={pending} accessibilityRole="button" style={styles.link} onPress={() => {
            clearSensitiveFields();
            setSignup(!signup);
          }}>
            <Text style={styles.label}>{signup ? 'Already registered? Sign in' : 'New here? Create an account'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.link} onPress={() => router.dismissTo('/')}>
            <Text style={styles.label}>Back to Home</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: { width: '100%', maxWidth: 480, alignSelf: 'center', padding: 22, gap: 16 },
  brand: { color: colors.green, fontWeight: '800', fontSize: 16 },
  title: { fontSize: 28, fontWeight: '800', color: colors.ink, letterSpacing: -0.6 },
  field: { gap: 6 },
  label: { color: colors.green, fontWeight: '700', fontSize: 15 },
  input: {
    backgroundColor: colors.surface, borderColor: colors.line, borderWidth: 1,
    borderRadius: 14, minHeight: 50, paddingHorizontal: 14, fontSize: 16, color: colors.ink,
  },
  primary: { padding: 16, alignItems: 'center', borderRadius: 14, backgroundColor: colors.green },
  primaryLabel: { color: colors.surface, fontSize: 16, fontWeight: '700' },
  link: { minHeight: 44, alignItems: 'center', justifyContent: 'center' },
  error: { color: '#963C28', fontWeight: '600', fontSize: 15 },
});
