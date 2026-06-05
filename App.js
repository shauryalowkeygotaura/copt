import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import {
  StyleSheet,
  Text,
  View,
  Pressable,
  ScrollView,
} from 'react-native';

// didnt wanna set up react navigation for 3 screens so im just
// swapping them with state. works fine
export default function App() {
  const [screen, setScreen] = useState('home');

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      {screen === 'home' && <Landing go={setScreen} />}
      {screen === 'login' && <EmptyPage title="log in" go={setScreen} />}
      {screen === 'register' && <EmptyPage title="sign up" go={setScreen} />}
    </View>
  );
}

// fake products for now, backend is a later week problem
const drops = [
  { id: 1, name: 'oversized graphic tee', price: '₹799', tag: 'hot' },
  { id: 2, name: 'retro runner sneakers', price: '₹3,499', tag: 'new' },
  { id: 3, name: 'wireless earbuds', price: '₹1,999', tag: 'restock' },
  { id: 4, name: 'cargo pants (the good ones)', price: '₹1,299', tag: 'new' },
  { id: 5, name: 'mystery box', price: '₹499', tag: '???' },
];

function Landing({ go }) {
  // counter does nothing useful yet, just felt wrong to have a shop with no cart
  const [cart, setCart] = useState(0);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      {/* top bar */}
      <View style={styles.topbar}>
        <Text style={styles.logo}>copt.</Text>
        <View style={styles.cartPill}>
          <Text style={styles.cartText}>cart · {cart}</Text>
        </View>
      </View>

      {/* the big hero text */}
      <Text style={styles.hero}>see it.{'\n'}want it.{'\n'}cop it.</Text>
      <Text style={styles.tagline}>
        one place for stuff that actually goes hard. sneakers, tees, tech —
        all the drops, none of the scrolling through 50 sketchy sites.
      </Text>

      {/* login / register buttons (they go to empty pages for now, thats allowed) */}
      <View style={styles.btnRow}>
        <Pressable
          style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
          onPress={() => go('login')}
        >
          <Text style={styles.btnText}>log in</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            styles.btn,
            styles.btnGhost,
            pressed && styles.btnPressed,
          ]}
          onPress={() => go('register')}
        >
          <Text style={[styles.btnText, styles.btnGhostText]}>sign up</Text>
        </Pressable>
      </View>

      {/* this weeks drops */}
      <Text style={styles.sectionTitle}>this week's drops</Text>
      {drops.map((item) => (
        <Pressable
          key={item.id}
          style={styles.card}
          onPress={() => setCart((c) => c + 1)}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.cardName}>{item.name}</Text>
            <Text style={styles.cardPrice}>{item.price}</Text>
          </View>
          <View style={styles.tagPill}>
            <Text style={styles.tagText}>{item.tag}</Text>
          </View>
        </Pressable>
      ))}
      <Text style={styles.hint}>(tap a drop to add it to cart. it does nothing else. yet.)</Text>

      <Text style={styles.footer}>copt · made for exun appdev inductions</Text>
    </ScrollView>
  );
}

// one component for both login and signup since theyre both empty rn
function EmptyPage({ title, go }) {
  return (
    <View style={styles.empty}>
      <Text style={styles.logo}>copt.</Text>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyText}>
        yeah there's nothing here yet. this page shows up properly in week 2,
        trust.
      </Text>
      <Pressable
        style={({ pressed }) => [styles.btn, pressed && styles.btnPressed]}
        onPress={() => go('home')}
      >
        <Text style={styles.btnText}>take me back</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: '#0d0d0f', // dark mode only. light mode users stay strong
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
  logo: {
    color: '#d9ff3f',
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  cartPill: {
    borderWidth: 1,
    borderColor: '#2c2c30',
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  cartText: {
    color: '#9a9aa0',
    fontSize: 13,
  },
  hero: {
    color: '#f4f4f5',
    fontSize: 52,
    fontWeight: '900',
    lineHeight: 54,
    letterSpacing: -2,
    marginBottom: 16,
  },
  tagline: {
    color: '#9a9aa0',
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 28,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 44,
  },
  btn: {
    backgroundColor: '#d9ff3f',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
  },
  btnPressed: {
    opacity: 0.7, // poor mans press animation
  },
  btnGhost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#3a3a40',
  },
  btnText: {
    color: '#0d0d0f',
    fontWeight: '700',
    fontSize: 16,
  },
  btnGhostText: {
    color: '#f4f4f5',
  },
  sectionTitle: {
    color: '#f4f4f5',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161618',
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
  },
  cardName: {
    color: '#e8e8ea',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 4,
  },
  cardPrice: {
    color: '#d9ff3f',
    fontSize: 14,
    fontWeight: '700',
  },
  tagPill: {
    backgroundColor: '#222226',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    color: '#9a9aa0',
    fontSize: 11,
  },
  hint: {
    color: '#56565c',
    fontSize: 12,
    marginTop: 6,
    marginBottom: 32,
  },
  footer: {
    color: '#3a3a40',
    fontSize: 12,
    textAlign: 'center',
  },
  empty: {
    flex: 1,
    padding: 24,
    paddingTop: 80,
    gap: 16,
    alignItems: 'flex-start',
  },
  emptyTitle: {
    color: '#f4f4f5',
    fontSize: 40,
    fontWeight: '900',
    letterSpacing: -1,
  },
  emptyText: {
    color: '#9a9aa0',
    fontSize: 15,
    lineHeight: 22,
    marginBottom: 8,
  },
});
