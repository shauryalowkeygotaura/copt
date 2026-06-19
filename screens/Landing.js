import { useState } from 'react';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { colors, shared } from '../theme';

const drops = [
  { id: 1, name: 'oversized graphic tee', price: '₹799', tag: 'hot' },
  { id: 2, name: 'retro runner sneakers', price: '₹3,499', tag: 'new' },
  { id: 3, name: 'wireless earbuds', price: '₹1,999', tag: 'restock' },
  { id: 4, name: 'cargo pants (the good ones)', price: '₹1,299', tag: 'new' },
  { id: 5, name: 'mystery box', price: '₹499', tag: '???' },
];

export default function Landing({ go }) {
  const [cart, setCart] = useState(0);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <View style={styles.topbar}>
        <Text style={shared.logo}>copt.</Text>
        <View style={styles.cartPill}>
          <Text style={styles.cartText}>cart · {cart}</Text>
        </View>
      </View>

      <Text style={styles.hero}>see it.{'\n'}want it.{'\n'}cop it.</Text>
      <Text style={styles.tagline}>
        one place for stuff that actually goes hard. all the drops, none of
        the scrolling through 50 sketchy sites.
      </Text>

      <View style={styles.btnRow}>
        <Pressable
          style={({ pressed }) => [shared.btn, styles.flexBtn, pressed && shared.btnPressed]}
          onPress={() => go('login')}
        >
          <Text style={shared.btnText}>log in</Text>
        </Pressable>
        <Pressable
          style={({ pressed }) => [
            shared.btn,
            shared.btnGhost,
            styles.flexBtn,
            pressed && shared.btnPressed,
          ]}
          onPress={() => go('register')}
        >
          <Text style={[shared.btnText, shared.btnGhostText]}>sign up</Text>
        </Pressable>
      </View>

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

const styles = StyleSheet.create({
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
  cartPill: {
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 6,
  },
  cartText: {
    color: colors.sub,
    fontSize: 13,
  },
  hero: {
    color: colors.text,
    fontSize: 52,
    fontWeight: '900',
    lineHeight: 54,
    letterSpacing: -2,
    marginBottom: 16,
  },
  tagline: {
    color: colors.sub,
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 28,
  },
  btnRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 44,
  },
  flexBtn: {
    flex: 1,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 14,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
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
    color: colors.lime,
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
    color: colors.sub,
    fontSize: 11,
  },
  hint: {
    color: colors.faint,
    fontSize: 12,
    marginTop: 6,
    marginBottom: 32,
  },
  footer: {
    color: colors.border,
    fontSize: 12,
    textAlign: 'center',
  },
});
