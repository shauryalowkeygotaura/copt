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
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { colors, shared } from '../theme';
import { authMessage } from '../authErrors';

export default function Register({ go }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  function validate() {
    if (!name.trim() || !email.trim() || !age.trim() || !city.trim() || !password) {
      return 'fill in everything';
    }
    if (!/^\d{1,3}$/.test(age.trim()) || Number(age) < 1 || Number(age) > 120) {
      return 'age should be a real number';
    }
    if (password.length < 6) {
      return 'password needs 6+ chars';
    }
    return '';
  }

  async function submit() {
    const problem = validate();
    if (problem) {
      setErr(problem);
      return;
    }
    setErr('');
    setBusy(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await setDoc(doc(db, 'users', cred.user.uid), {
        name: name.trim(),
        email: email.trim(),
        age: Number(age),
        city: city.trim(),
        createdAt: serverTimestamp(),
      });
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
        <Text style={styles.title}>make an account</Text>
        <Text style={styles.sub}>takes ten seconds. then the drops are yours.</Text>

        <View style={styles.field}>
          <Text style={shared.label}>name</Text>
          <TextInput
            style={shared.input}
            value={name}
            onChangeText={setName}
            placeholder="what do we call you"
            placeholderTextColor={colors.faint}
          />
        </View>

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

        <View style={styles.splitRow}>
          <View style={[styles.field, styles.splitItem]}>
            <Text style={shared.label}>age</Text>
            <TextInput
              style={shared.input}
              value={age}
              onChangeText={setAge}
              placeholder="18"
              placeholderTextColor={colors.faint}
              keyboardType="number-pad"
              maxLength={3}
            />
          </View>
          <View style={[styles.field, styles.splitItem]}>
            <Text style={shared.label}>city</Text>
            <TextInput
              style={shared.input}
              value={city}
              onChangeText={setCity}
              placeholder="delhi"
              placeholderTextColor={colors.faint}
            />
          </View>
        </View>

        <View style={styles.field}>
          <Text style={shared.label}>password</Text>
          <TextInput
            style={shared.input}
            value={password}
            onChangeText={setPassword}
            placeholder="6+ chars"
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
          <Text style={shared.btnText}>{busy ? 'creating...' : 'cop an account'}</Text>
        </Pressable>

        <View style={styles.row}>
          <Text style={styles.muted}>already in? </Text>
          <Pressable onPress={() => go('login')}>
            <Text style={shared.link}>log in</Text>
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
    paddingTop: 72,
    paddingBottom: 40,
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
  splitRow: {
    flexDirection: 'row',
    gap: 12,
  },
  splitItem: {
    flex: 1,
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
