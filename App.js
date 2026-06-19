import { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebaseConfig';
import { colors } from './theme';
import Landing from './screens/Landing';
import Login from './screens/Login';
import Register from './screens/Register';
import Profile from './screens/Profile';

export default function App() {
  const [user, setUser] = useState(null);
  const [booting, setBooting] = useState(true);
  const [route, setRoute] = useState('landing');

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      if (!u) setRoute('landing');
      setBooting(false);
    });
    return unsub;
  }, []);

  return (
    <View style={styles.app}>
      <StatusBar style="light" />
      {booting ? (
        <View style={styles.center}>
          <ActivityIndicator color={colors.lime} />
        </View>
      ) : user ? (
        <Profile user={user} />
      ) : route === 'login' ? (
        <Login go={setRoute} />
      ) : route === 'register' ? (
        <Register go={setRoute} />
      ) : (
        <Landing go={setRoute} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  app: {
    flex: 1,
    backgroundColor: colors.bg,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
