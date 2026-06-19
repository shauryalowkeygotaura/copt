import { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  TextInput,
  ActivityIndicator,
  ScrollView,
  Alert,
} from 'react-native';
import { signOut } from 'firebase/auth';
import { doc, getDoc, updateDoc, deleteDoc } from 'firebase/firestore';
import { auth, db } from '../firebaseConfig';
import { colors, shared } from '../theme';

export default function Profile({ user }) {
  const ref = doc(db, 'users', user.uid);

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [city, setCity] = useState('');

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const snap = await getDoc(ref);
        if (!alive) return;
        if (snap.exists()) {
          const d = snap.data();
          setData(d);
          setName(d.name || '');
          setAge(d.age != null ? String(d.age) : '');
          setCity(d.city || '');
        }
      } catch (e) {
        if (alive) setErr('couldnt load your info, pull down later');
      } finally {
        if (alive) setLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, []);

  async function save() {
    if (!name.trim() || !age.trim() || !city.trim()) {
      setErr('fields cant be empty');
      return;
    }
    if (!/^\d{1,3}$/.test(age.trim()) || Number(age) < 1 || Number(age) > 120) {
      setErr('age should be a real number');
      return;
    }
    setErr('');
    setBusy(true);
    try {
      const next = { name: name.trim(), age: Number(age), city: city.trim() };
      await updateDoc(ref, next);
      setData((d) => ({ ...d, ...next }));
      setEditing(false);
    } catch (e) {
      setErr('couldnt save, try again');
    } finally {
      setBusy(false);
    }
  }

  function cancelEdit() {
    setName(data?.name || '');
    setAge(data?.age != null ? String(data.age) : '');
    setCity(data?.city || '');
    setErr('');
    setEditing(false);
  }

  function confirmDelete() {
    Alert.alert('delete your data?', 'this wipes your stored info for good.', [
      { text: 'nah', style: 'cancel' },
      { text: 'delete', style: 'destructive', onPress: doDelete },
    ]);
  }

  async function doDelete() {
    setBusy(true);
    try {
      await deleteDoc(ref);
      await signOut(auth);
    } catch (e) {
      setErr('couldnt delete, try again');
      setBusy(false);
    }
  }

  async function logout() {
    try {
      await signOut(auth);
    } catch (e) {
      setErr('couldnt log out, try again');
    }
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.lime} />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.topbar}>
        <Text style={shared.logo}>copt.</Text>
        <Pressable onPress={logout} hitSlop={10}>
          <Text style={styles.logout}>log out</Text>
        </Pressable>
      </View>

      <Text style={styles.title}>your profile</Text>
      <Text style={styles.sub}>this is what copt has on you.</Text>

      {!data ? (
        <Text style={styles.empty}>
          no info stored yet for {user.email}. weird, but you can re-register.
        </Text>
      ) : editing ? (
        <View style={styles.editBlock}>
          <View style={styles.field}>
            <Text style={shared.label}>name</Text>
            <TextInput style={shared.input} value={name} onChangeText={setName} />
          </View>
          <View style={styles.field}>
            <Text style={shared.label}>age</Text>
            <TextInput
              style={shared.input}
              value={age}
              onChangeText={setAge}
              keyboardType="number-pad"
              maxLength={3}
            />
          </View>
          <View style={styles.field}>
            <Text style={shared.label}>city</Text>
            <TextInput style={shared.input} value={city} onChangeText={setCity} />
          </View>
          <Text style={styles.readonlyNote}>email ({user.email}) can't be changed.</Text>

          {err ? <Text style={shared.error}>{err}</Text> : null}

          <Pressable
            style={({ pressed }) => [shared.btn, styles.cta, (pressed || busy) && shared.btnPressed]}
            onPress={save}
            disabled={busy}
          >
            <Text style={shared.btnText}>{busy ? 'saving...' : 'save changes'}</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [shared.btn, shared.btnGhost, styles.cta, pressed && shared.btnPressed]}
            onPress={cancelEdit}
            disabled={busy}
          >
            <Text style={[shared.btnText, shared.btnGhostText]}>cancel</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.card}>
          <Row label="name" value={data.name} />
          <Row label="email" value={data.email} />
          <Row label="age" value={String(data.age)} />
          <Row label="city" value={data.city} last />
        </View>
      )}

      {data && !editing ? (
        <>
          {err ? <Text style={shared.error}>{err}</Text> : null}
          <Pressable
            style={({ pressed }) => [shared.btn, styles.cta, pressed && shared.btnPressed]}
            onPress={() => setEditing(true)}
          >
            <Text style={shared.btnText}>edit info</Text>
          </Pressable>
          <Pressable
            style={({ pressed }) => [styles.deleteBtn, pressed && shared.btnPressed]}
            onPress={confirmDelete}
            disabled={busy}
          >
            <Text style={styles.deleteText}>delete my data</Text>
          </Pressable>
        </>
      ) : null}
    </ScrollView>
  );
}

function Row({ label, value, last }) {
  return (
    <View style={[styles.dataRow, last && styles.dataRowLast]}>
      <Text style={styles.dataLabel}>{label}</Text>
      <Text style={styles.dataValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    padding: 24,
    paddingTop: 64,
    paddingBottom: 48,
  },
  topbar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 36,
  },
  logout: {
    color: colors.sub,
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: colors.text,
    fontSize: 34,
    fontWeight: '900',
    letterSpacing: -1,
  },
  sub: {
    color: colors.sub,
    fontSize: 15,
    marginTop: 6,
    marginBottom: 28,
  },
  empty: {
    color: colors.sub,
    fontSize: 15,
    lineHeight: 22,
  },
  card: {
    backgroundColor: colors.card,
    borderRadius: 16,
    paddingHorizontal: 18,
  },
  dataRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.inputBorder,
  },
  dataRowLast: {
    borderBottomWidth: 0,
  },
  dataLabel: {
    color: colors.sub,
    fontSize: 14,
  },
  dataValue: {
    color: colors.text,
    fontSize: 15,
    fontWeight: '600',
    maxWidth: '65%',
    textAlign: 'right',
  },
  editBlock: {
    marginTop: 4,
  },
  field: {
    marginBottom: 16,
  },
  readonlyNote: {
    color: colors.faint,
    fontSize: 12,
    marginBottom: 4,
  },
  cta: {
    marginTop: 12,
  },
  deleteBtn: {
    marginTop: 20,
    alignItems: 'center',
    paddingVertical: 12,
  },
  deleteText: {
    color: colors.danger,
    fontSize: 14,
    fontWeight: '700',
  },
});
