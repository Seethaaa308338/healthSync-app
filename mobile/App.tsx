import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

import NutritionScreen from './screens/NutritionScreen';
import AppointmentsScreen from './screens/AppointmentsScreen';
import LoginScreen from './screens/LoginScreen';

const API_URL = 'http://10.0.2.2:3000';

type DashboardData = {
  today: {
    steps: number;
    activeMinutes: number;
    sleepHours: number;
    caloriesConsumed: number;
    proteinConsumed: number;
  };

  goals: {
    dailySteps: number;
    dailyCalories: number;
  };

  upcomingAppointment: {
    doctorName: string;
    clinicName: string;
    reason: string;
  } | null;

  weather: {
    current: {
      temperature_2m: number;
      apparent_temperature: number;
      relative_humidity_2m: number;
      precipitation: number;
      wind_speed_10m: number;
    };
    suggestion: string;
  };
};

export default function App() {
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [showNutrition, setShowNutrition] = useState(false);
  const [showAppointments, setShowAppointments] = useState(false);

  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState('');

  const handleLogout = () => {
    setUserId(null);
    setUserName('');
    setDashboard(null);
    setShowNutrition(false);
    setShowAppointments(false);
    setError('');
  };

  useEffect(() => {
    if (!userId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    setError('');

    fetch(`${API_URL}/dashboard/${userId}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Could not load dashboard');
        }

        return response.json();
      })
      .then((data) => {
        setDashboard(data);
      })
      .catch(() => {
        setError('Could not connect to the backend');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [userId, showAppointments, showNutrition]);

  if (!userId) {
    return (
      <LoginScreen
        onLogin={(id, name) => {
          setUserId(id);
          setUserName(name);
        }}
      />
    );
  }

  if (showNutrition) {
    return (
      <SafeAreaView style={styles.container}>
        <NutritionScreen
          userId={userId}
          onBack={() => setShowNutrition(false)}
        />
      </SafeAreaView>
    );
  }

  if (showAppointments) {
    return (
      <SafeAreaView style={styles.container}>
        <AppointmentsScreen
          userId={userId}
          onBack={() => setShowAppointments(false)}
        />
      </SafeAreaView>
    );
  }

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color="#0C7C69" />
        <Text>Loading HealthSync...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <Text>Make sure the NestJS backend is running.</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView>
        <Text style={styles.logo}>HEALTHSYNC</Text>

        <Text style={styles.heading}>
          {getGreeting()} {userName} 👋
        </Text>

        <Text style={styles.subtitle}>
          Your health information in one place.
        </Text>

        <Pressable style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Log out</Text>
        </Pressable>

        <View style={styles.scoreCard}>
          <Text style={styles.cardLabel}>TODAY’S WELLNESS</Text>
          <Text style={styles.score}>Good progress</Text>
          <Text style={styles.whiteText}>
            Keep building healthy habits.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>LOCAL WEATHER</Text>

        <View style={styles.weatherCard}>
          {dashboard?.weather ? (
            <>
              <Text style={styles.weatherTemperature}>
                {dashboard.weather.current.temperature_2m}°C
              </Text>

              <Text style={styles.weatherDetails}>
                Feels like{' '}
                {dashboard.weather.current.apparent_temperature}°C
              </Text>

              <Text style={styles.weatherDetails}>
                Humidity:{' '}
                {dashboard.weather.current.relative_humidity_2m}%
              </Text>

              <Text style={styles.weatherSuggestion}>
                {dashboard.weather.suggestion}
              </Text>
            </>
          ) : (
            <Text>Weather unavailable.</Text>
          )}
        </View>

        <Text style={styles.sectionTitle}>TODAY’S ACTIVITY</Text>

        <View style={styles.row}>
          <Metric
            title="Steps"
            value={dashboard?.today.steps.toString() ?? '0'}
            goal={`Goal: ${dashboard?.goals.dailySteps}`}
          />

          <Metric
            title="Active"
            value={`${dashboard?.today.activeMinutes ?? 0} min`}
            goal="Movement"
          />
        </View>

        <View style={styles.row}>
          <Metric
            title="Sleep"
            value={`${dashboard?.today.sleepHours ?? 0} hrs`}
            goal="Last night"
          />

          <Metric
            title="Calories"
            value={`${dashboard?.today.caloriesConsumed ?? 0}`}
            goal={`Goal: ${dashboard?.goals.dailyCalories}`}
          />
        </View>

        <Text style={styles.sectionTitle}>UPCOMING APPOINTMENT</Text>

        <View style={styles.appointmentCard}>
          {dashboard?.upcomingAppointment ? (
            <>
              <Text style={styles.appointmentDoctor}>
                {dashboard.upcomingAppointment.doctorName}
              </Text>

              <Text>{dashboard.upcomingAppointment.clinicName}</Text>
              <Text>{dashboard.upcomingAppointment.reason}</Text>
            </>
          ) : (
            <Text>No upcoming appointments.</Text>
          )}
        </View>

        <Pressable
          style={styles.openButton}
          onPress={() => setShowNutrition(true)}
        >
          <Text style={styles.openButtonText}>Open Nutrition</Text>
        </Pressable>

        <Pressable
          style={styles.openButton}
          onPress={() => setShowAppointments(true)}
        >
          <Text style={styles.openButtonText}>Open Appointments</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return 'Good morning';
  }

  if (hour < 17) {
    return 'Good afternoon';
  }

  if (hour < 21) {
    return 'Good evening';
  }

  return 'Hello';
}

function Metric({
  title,
  value,
  goal,
}: {
  title: string;
  value: string;
  goal: string;
}) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricTitle}>{title}</Text>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricGoal}>{goal}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F6',
    padding: 20,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },

  logo: {
    color: '#0C7C69',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
    marginTop: 20,
  },

  heading: {
    color: '#163F36',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 8,
  },

  subtitle: {
    color: '#607B73',
    fontSize: 15,
    marginTop: 5,
  },

  logoutButton: {
    alignSelf: 'flex-end',
    marginTop: 12,
  },

  logoutText: {
    color: '#0C7C69',
    fontWeight: '800',
  },

  scoreCard: {
    backgroundColor: '#0C7C69',
    borderRadius: 20,
    padding: 22,
    marginTop: 24,
  },

  cardLabel: {
    color: '#BDE9DA',
    fontSize: 12,
    fontWeight: '800',
  },

  score: {
    color: 'white',
    fontSize: 28,
    fontWeight: '800',
    marginTop: 8,
  },

  whiteText: {
    color: 'white',
    marginTop: 5,
  },

  sectionTitle: {
    color: '#658078',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 25,
    marginBottom: 10,
  },

  weatherCard: {
    backgroundColor: '#E5F3EF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,
  },

  weatherTemperature: {
    color: '#163F36',
    fontSize: 30,
    fontWeight: '800',
  },

  weatherDetails: {
    color: '#58736B',
    marginTop: 4,
  },

  weatherSuggestion: {
    color: '#0C7C69',
    fontWeight: '700',
    marginTop: 12,
    lineHeight: 20,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  metricCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    width: '48%',
    marginBottom: 12,
  },

  metricTitle: {
    color: '#58736B',
    fontSize: 13,
  },

  metricValue: {
    color: '#163F36',
    fontSize: 23,
    fontWeight: '800',
    marginTop: 8,
  },

  metricGoal: {
    color: '#789189',
    fontSize: 12,
    marginTop: 4,
  },

  appointmentCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    marginBottom: 10,
  },

  appointmentDoctor: {
    color: '#163F36',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 5,
  },

  openButton: {
    backgroundColor: '#0C7C69',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },

  openButtonText: {
    color: 'white',
    fontWeight: '800',
  },

  error: {
    color: 'red',
    fontSize: 16,
    marginBottom: 8,
  },
});