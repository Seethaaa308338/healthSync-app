import { useState } from 'react';
import {
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Picker } from '@react-native-picker/picker';

const API_URL = 'http://10.0.2.2:3000';

export type LoggedInUser = {
  id: string;
  name: string;
  email: string;
  age?: number;
  gender?: string;
  weight?: number;
  height?: number;
  healthGoal?: string;
};

type LoginScreenProps = {
  onLogin: (user: LoggedInUser) => void;
};

type FormErrors = {
  name?: string;
  email?: string;
  password?: string;
  age?: string;
  gender?: string;
  weight?: string;
  height?: string;
  healthGoal?: string;
};

const healthGoals = [
  'Weight management',
  'Improve fitness',
  'Build muscle',
  'Healthy eating',
  'Stress management',
  'Better sleep',
];

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [mode, setMode] = useState<'login' | 'register'>('login');

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [healthGoal, setHealthGoal] = useState('');

  const [email, setEmail] = useState('demo@healthsync.com');
  const [password, setPassword] = useState('');

  const [errors, setErrors] = useState<FormErrors>({});
  const [loading, setLoading] = useState(false);

  const validateEmail = (value: string) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  };

  const validatePassword = (value: string) => {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value);
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (mode === 'register') {
      if (!name.trim()) {
        newErrors.name = 'Name is required.';
      }

      const ageNumber = Number(age);

      if (!age) {
        newErrors.age = 'Age is required.';
      } else if (
        !Number.isInteger(ageNumber) ||
        ageNumber < 13 ||
        ageNumber > 120
      ) {
        newErrors.age = 'Age must be between 13 and 120.';
      }

      if (!gender) {
        newErrors.gender = 'Please select your gender.';
      }

      const weightNumber = Number(weight);

      if (!weight) {
        newErrors.weight = 'Weight is required.';
      } else if (weightNumber < 20 || weightNumber > 300) {
        newErrors.weight = 'Weight must be between 20 and 300 kg.';
      }

      const heightNumber = Number(height);

      if (!height) {
        newErrors.height = 'Height is required.';
      } else if (heightNumber < 100 || heightNumber > 250) {
        newErrors.height = 'Height must be between 100 and 250 cm.';
      }

      if (!healthGoal) {
        newErrors.healthGoal = 'Please select a health goal.';
      }
    }

    if (!email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!validateEmail(email)) {
      newErrors.email =
        'Enter a valid email, such as user@gmail.com.';
    }

    if (!password) {
      newErrors.password = 'Password is required.';
    } else if (mode === 'register' && !validatePassword(password)) {
      newErrors.password =
        'Password must contain 8 characters, uppercase, lowercase, and a number.';
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const submit = async () => {
    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const requestBody =
        mode === 'register'
          ? {
              name: name.trim(),
              email: email.trim().toLowerCase(),
              password,
              age: Number(age),
              gender,
              weight: Number(weight),
              height: Number(height),
              healthGoal,
            }
          : {
              email: email.trim().toLowerCase(),
              password,
            };

      const response = await fetch(`${API_URL}/users/${mode}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(requestBody),
      });

      const data = await response.json();

      if (!response.ok) {
        const message = Array.isArray(data.message)
          ? data.message.join('\n')
          : data.message || 'Could not continue';

        throw new Error(message);
      }

      if (mode === 'register') {
        Alert.alert(
          'Registration successful',
          'Your account has been created. Please log in.',
        );

        setMode('login');
        setName('');
        setAge('');
        setGender('');
        setWeight('');
        setHeight('');
        setHealthGoal('');
        setPassword('');
        setErrors({});
      } else {
        onLogin({
          id: String(data.id),
          name: data.name ?? '',
          email: data.email ?? email,
          age: data.age,
          gender: data.gender,
          weight: data.weight,
          height: data.height,
          healthGoal: data.healthGoal,
        });
      }
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error
          ? error.message
          : 'Could not continue',
      );
    } finally {
      setLoading(false);
    }
  };

  const switchMode = () => {
    setMode(mode === 'login' ? 'register' : 'login');
    setErrors({});
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.logo}>HEALTHSYNC</Text>

        <Text style={styles.heading}>
          {mode === 'login'
            ? 'Welcome back'
            : 'Create your account'}
        </Text>

        <Text style={styles.subtitle}>
          Manage your health and wellness in one place.
        </Text>

        {mode === 'register' && (
          <>
            <TextInput
              style={styles.input}
              placeholder="Full name"
              value={name}
              onChangeText={setName}
            />

            {errors.name && (
              <Text style={styles.error}>{errors.name}</Text>
            )}

            <TextInput
              style={styles.input}
              placeholder="Age"
              keyboardType="number-pad"
              value={age}
              maxLength={3}
              onChangeText={(value) =>
                setAge(value.replace(/[^0-9]/g, ''))
              }
            />

            {errors.age && (
              <Text style={styles.error}>{errors.age}</Text>
            )}

            <Text style={styles.fieldLabel}>Gender</Text>

            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={gender}
                onValueChange={(value) => setGender(value)}
              >
                <Picker.Item
                  label="Select gender"
                  value=""
                />
                <Picker.Item label="Male" value="Male" />
                <Picker.Item label="Female" value="Female" />
                <Picker.Item
                  label="Non-binary"
                  value="Non-binary"
                />
                <Picker.Item
                  label="Prefer not to say"
                  value="Prefer not to say"
                />
              </Picker>
            </View>

            {errors.gender && (
              <Text style={styles.error}>{errors.gender}</Text>
            )}

            <TextInput
              style={styles.input}
              placeholder="Weight in kg"
              keyboardType="decimal-pad"
              value={weight}
              maxLength={6}
              onChangeText={(value) =>
                setWeight(value.replace(/[^0-9.]/g, ''))
              }
            />

            {errors.weight && (
              <Text style={styles.error}>{errors.weight}</Text>
            )}

            <TextInput
              style={styles.input}
              placeholder="Height in cm"
              keyboardType="number-pad"
              value={height}
              maxLength={3}
              onChangeText={(value) =>
                setHeight(value.replace(/[^0-9]/g, ''))
              }
            />

            {errors.height && (
              <Text style={styles.error}>{errors.height}</Text>
            )}

            <Text style={styles.fieldLabel}>Health goal</Text>

            <View style={styles.pickerContainer}>
              <Picker
                selectedValue={healthGoal}
                onValueChange={(value) => setHealthGoal(value)}
              >
                <Picker.Item
                  label="Select health goal"
                  value=""
                />

                {healthGoals.map((goal) => (
                  <Picker.Item
                    key={goal}
                    label={goal}
                    value={goal}
                  />
                ))}
              </Picker>
            </View>

            {errors.healthGoal && (
              <Text style={styles.error}>
                {errors.healthGoal}
              </Text>
            )}
          </>
        )}

        <TextInput
          style={styles.input}
          placeholder="Email"
          autoCapitalize="none"
          keyboardType="email-address"
          value={email}
          onChangeText={setEmail}
        />

        {errors.email && (
          <Text style={styles.error}>{errors.email}</Text>
        )}

        <TextInput
          style={styles.input}
          placeholder={
            mode === 'register'
              ? 'Password: 8 characters, uppercase, lowercase, number'
              : 'Password'
          }
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {errors.password && (
          <Text style={styles.error}>{errors.password}</Text>
        )}

        <Pressable style={styles.button} onPress={submit}>
          <Text style={styles.buttonText}>
            {loading
              ? 'Please wait...'
              : mode === 'login'
                ? 'Login'
                : 'Register'}
          </Text>
        </Pressable>

        <Pressable onPress={switchMode}>
          <Text style={styles.link}>
            {mode === 'login'
              ? 'New user? Create an account'
              : 'Already registered? Login'}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#DDF2EB',
  },

  content: {
    flexGrow: 1,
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
    marginBottom: 4,
    fontSize: 16,
  },

  fieldLabel: {
    color: '#30554C',
    fontWeight: '700',
    marginTop: 12,
    marginBottom: 5,
  },

  pickerContainer: {
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 4,
  },

  error: {
    color: '#B42318',
    fontSize: 12,
    marginBottom: 8,
    marginLeft: 4,
  },

  button: {
    backgroundColor: '#0C7C69',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 15,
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