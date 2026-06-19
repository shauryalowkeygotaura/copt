import { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { colors, shared } from '../theme';
import { authMessage } from '../authErrors';

export default function Login({ go }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function submit() {
    if (!email.trim() || !password) {
      setErr('fill in both fields');
      return;
    }
    setErr('');
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email.trim(), password);
      // on success App's auth listener swaps to the profile screen
    } catch (e) {
      setErr(authMessage(e.code));
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <Text style={shared.logo}>copt.</Text>
        <Text style={styles.title}>welcome back</Text>
        <Text style={styles.sub}>log in to get back to the drops.</Text>

        <View style={styles.field}>
          <Text style={shared.label}>email</Text>
          <TextInput
            style={shared.input}
            value={email}
            onChangeText={setEmail}
            placeholder="you@email.com"
            placeholderTextColor={colors.faint}
            autoCapitalize="none"
            keyboardType="email-address"
            autoComplete="email"
          />
        </View>

        <View style={styles.field}>
          <Text style={shared.label}>password</Text>
          <TextInput
            style={shared.input}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor={colors.faint}
            secureTextEntry
          />
        </View>

        {err ? <Text style={shared.error}>{err}</Text> : null}

        <Pressable
          style={({ pressed }) => [shared.btn, styles.cta, (pressed || busy) && shared.btnPressed]}
          onPress={submit}
          disabled={busy}
        >
          <Text style={shared.btnText}>{busy ? 'logging in...' : 'log in'}</Text>
        </Pressable>

        <View style={styles.row}>
          <Text style={styles.muted}>new here? </Text>
          <Pressable onPress={() => go('register')}>
            <Text style={shared.link}>make an account</Text>
          </Pressable>
        </View>

        <Pressable onPress={() => go('landing')} style={styles.back}>
          <Text style={styles.muted}>← back to shop</Text>
        </Pressable>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  scroll: {
    padding: 24,
    paddingTop: 80,
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
    marginTop: 24,
  },
  sub: {
    color: colors.sub,
    fontSize: 15,
    marginTop: 6,
    marginBottom: 28,
  },
  field: {
    marginBottom: 16,
  },
  cta: {
    marginTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
  },
  muted: {
    color: colors.sub,
    fontSize: 14,
  },
  back: {
    alignItems: 'center',
    marginTop: 28,
  },
});
