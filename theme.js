import { StyleSheet } from 'react-native';

export const colors = {
  bg: '#0d0d0f',
  card: '#161618',
  lime: '#d9ff3f',
  text: '#f4f4f5',
  sub: '#9a9aa0',
  border: '#3a3a40',
  inputBorder: '#2c2c30',
  faint: '#56565c',
  danger: '#ff6b6b',
};

export const shared = StyleSheet.create({
  logo: {
    color: colors.lime,
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: -1,
  },
  btn: {
    backgroundColor: colors.lime,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    alignItems: 'center',
  },
  btnPressed: {
    opacity: 0.7,
  },
  btnText: {
    color: colors.bg,
    fontWeight: '700',
    fontSize: 16,
  },
  btnGhost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: colors.border,
  },
  btnGhostText: {
    color: colors.text,
  },
  label: {
    color: colors.sub,
    fontSize: 13,
    marginBottom: 6,
    marginLeft: 2,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.inputBorder,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: colors.text,
    fontSize: 16,
  },
  error: {
    color: colors.danger,
    fontSize: 13,
    marginTop: 4,
  },
  link: {
    color: colors.lime,
    fontWeight: '700',
  },
});
