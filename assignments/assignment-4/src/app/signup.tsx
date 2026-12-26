import { router, Stack } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet,
  Text, TextInput, View, type TextInputProps,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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

  function submit() {
    const problem = validate({ signup, name, email, password, confirmation });
    setNotice('');
    setError(problem ?? '');
    if (problem) return;
    clearSensitiveFields();
    setNotice('Form checks passed. No account request was sent.');
  }

  return (
    <SafeAreaView edges={['left', 'right', 'bottom']} style={styles.screen}>
      <Stack.Screen options={{ title: 'Account', headerBackTitle: 'Back' }} />
      <KeyboardAvoidingView style={styles.screen} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <Text style={styles.brand}>CampusStore</Text>
          <Text accessibilityRole="header" style={styles.title}>{signup ? 'Create your account' : 'Welcome back'}</Text>
          {signup && <Field label="Full name" autoComplete="name" autoCapitalize="words" value={name} onChangeText={setName} />}
          <Field label="Email" autoComplete="email" keyboardType="email-address" value={email} onChangeText={setEmail} />
          <Field label="Password" autoComplete={signup ? 'new-password' : 'current-password'}
            secureTextEntry value={password} onChangeText={setPassword} onSubmitEditing={signup ? undefined : submit} />
          {signup && (
            <Field label="Confirm password" autoComplete="new-password" secureTextEntry
              value={confirmation} onChangeText={setConfirmation} onSubmitEditing={submit} />
          )}
          {error && <Text accessibilityRole="alert" style={styles.error}>{error}</Text>}
          {notice && <Text accessibilityLiveRegion="polite" style={styles.label}>{notice}</Text>}
          <Pressable accessibilityRole="button" style={styles.primary} onPress={submit}>
            <Text style={styles.primaryLabel}>{signup ? 'Create Account' : 'Sign In'}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.link} onPress={() => {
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
