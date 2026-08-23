import { useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const API_URL = 'http://10.0.2.2:3000';

type LoginScreenProps = {
  onLogin: (userId: string, userName: string) => void;
};

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('demo@healthsync.com');
  const [password, setPassword] = useState('password123');
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    if (!email || !password || (mode === 'register' && !name)) {
      Alert.alert('Missing details', 'Please complete all fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/users/${mode}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(
          mode === 'register'
            ? { name, email, password }
            : { email, password },
        ),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Could not continue');
      }

      if (mode === 'register') {
        setMode('login');
        setName('');
        setPassword('');

        Alert.alert(
          'Account created',
          'Your account was created successfully. Please log in.',
        );

        return;
      }

      onLogin(data.id, data.name);
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error ? error.message : 'Could not continue',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.logo}>HEALTHSYNC</Text>

        <Text style={styles.heading}>
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </Text>

        <Text style={styles.subtitle}>
          Manage your health and wellness in one place.
        </Text>

        {mode === 'register' && (
          <TextInput
            style={styles.input}
            placeholder="Your name"
            value={name}
            onChangeText={setName}
          />
        )}

        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        <Pressable style={styles.button} onPress={submit}>
          <Text style={styles.buttonText}>
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login'
                : 'Register'}
          </Text>
        </Pressable>

        <Pressable
          onPress={() => {
            setMode(mode === 'login' ? 'register' : 'login');
          }}
        >
          <Text style={styles.link}>
            {mode === 'login'
              ? 'New user? Create an account'
              : 'Already registered? Login'}
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DDF2EB',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
  },

  logo: {
    color: '#0C7C69',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  },

  heading: {
    color: '#163F36',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 15,
  },

  subtitle: {
    color: '#607B73',
    fontSize: 15,
    marginTop: 8,
    marginBottom: 25,
  },

  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    fontSize: 16,
  },

  button: {
    backgroundColor: '#0C7C69',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: 'white',
    fontWeight: '800',
    fontSize: 16,
  },

  link: {
    color: '#0C7C69',
    textAlign: 'center',
    fontWeight: '700',
    marginTop: 20,
  },
});