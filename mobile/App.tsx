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

import AppointmentsScreen from './screens/AppointmentsScreen';
import LoginScreen, { LoggedInUser } from './screens/LoginScreen';
import NutritionScreen from './screens/NutritionScreen';
import ProfileScreen from './screens/ProfileScreen';

const API_URL = 'http://10.0.2.2:3000';

const getGreeting = () => {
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
};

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
    appointmentDate?: string;
  } | null;

  weather?: {
    current: {
      temperature_2m: number;
      apparent_temperature: number;
      relative_humidity_2m: number;
      wind_speed_10m: number;
    };
    suggestion: string;
  };
};

export default function App() {
  const [dashboard, setDashboard] =
    useState<DashboardData | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [showNutrition, setShowNutrition] = useState(false);
  const [showAppointments, setShowAppointments] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const [user, setUser] = useState<LoggedInUser | null>(null);

  useEffect(() => {
    if (!user) {
      setDashboard(null);
      setLoading(false);
      return;
    }

    const loadDashboard = async () => {
      setLoading(true);
      setError('');

      try {
        const response = await fetch(
          `${API_URL}/dashboard/${user.id}`,
        );

        if (!response.ok) {
          throw new Error('Could not load dashboard');
        }

        const data = await response.json();
        setDashboard(data);
      } catch {
        setError('Could not connect to the backend');
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, [user, showNutrition, showAppointments]);

  const handleLogin = (loggedInUser: LoggedInUser) => {
    setUser(loggedInUser);
    setDashboard(null);
    setShowProfile(false);
    setShowNutrition(false);
    setShowAppointments(false);
    setError('');
  };

  const handleLogout = () => {
    setUser(null);
    setDashboard(null);
    setShowProfile(false);
    setShowNutrition(false);
    setShowAppointments(false);
    setError('');
  };

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  if (showProfile) {
    return (
      <SafeAreaView style={styles.container}>
        <ProfileScreen
          userName={user.name}
          email={user.email}
          age={user.age}
          gender={user.gender}
          weight={user.weight}
          height={user.height}
          healthGoal={user.healthGoal}
          onBack={() => setShowProfile(false)}
          onLogout={handleLogout}
        />
      </SafeAreaView>
    );
  }

  if (showNutrition) {
    return (
      <SafeAreaView style={styles.container}>
        <NutritionScreen
          userId={user.id}
          onBack={() => setShowNutrition(false)}
        />
      </SafeAreaView>
    );
  }

  if (showAppointments) {
    return (
      <SafeAreaView style={styles.container}>
        <AppointmentsScreen
          userId={user.id}
          onBack={() => setShowAppointments(false)}
        />
      </SafeAreaView>
    );
  }

  if (loading || !dashboard) {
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
        <View style={styles.topRow}>
          <Text style={styles.logo}>HEALTHSYNC</Text>

          <Pressable
            style={styles.profileIcon}
            onPress={() => setShowProfile(true)}
          >
            <Text style={styles.profileIconText}>
              {user.name
                ? user.name.charAt(0).toUpperCase()
                : 'U'}
            </Text>
          </Pressable>
        </View>

        <Text style={styles.heading}>
          {getGreeting()} {user.name || 'there'} 👋
        </Text>

        <Text style={styles.subtitle}>
          Your health information in one place.
        </Text>

        <View style={styles.scoreCard}>
          <Text style={styles.cardLabel}>TODAY’S WELLNESS</Text>

          <Text style={styles.score}>Good progress</Text>

          <Text style={styles.whiteText}>
            Keep building healthy habits.
          </Text>
        </View>

        <View style={styles.quickActions}>
          <Pressable
            style={styles.actionCard}
            onPress={() => setShowNutrition(true)}
          >
            <Text style={styles.actionIcon}>🍽️</Text>

            <Text style={styles.actionTitle}>
              Track nutrition
            </Text>

            <Text style={styles.actionSubtitle}>
              Log your meals
            </Text>
          </Pressable>

          <Pressable
            style={styles.actionCard}
            onPress={() => setShowAppointments(true)}
          >
            <Text style={styles.actionIcon}>📅</Text>

            <Text style={styles.actionTitle}>
              Appointments
            </Text>

            <Text style={styles.actionSubtitle}>
              Manage visits
            </Text>
          </Pressable>
        </View>

        {dashboard.weather && (
          <>
            <Text style={styles.sectionTitle}>
              TRIVANDRUM WEATHER
            </Text>

            <View style={styles.weatherCard}>
              <Text style={styles.weatherTitle}>
                Current outdoor conditions
              </Text>

              <Text style={styles.weatherValue}>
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
            </View>
          </>
        )}

        <Text style={styles.sectionTitle}>
          TODAY’S ACTIVITY
        </Text>

        <View style={styles.row}>
          <Metric
            title="Steps"
            value={dashboard.today.steps.toString()}
            goal={`Goal: ${dashboard.goals.dailySteps}`}
          />

          <Metric
            title="Active"
            value={`${dashboard.today.activeMinutes} min`}
            goal="Movement"
          />
        </View>

        <View style={styles.row}>
          <Metric
            title="Sleep"
            value={`${dashboard.today.sleepHours} hrs`}
            goal="Last night"
          />

          <Metric
            title="Calories"
            value={`${dashboard.today.caloriesConsumed}`}
            goal={`Goal: ${dashboard.goals.dailyCalories}`}
          />
        </View>

        <Text style={styles.sectionTitle}>
          UPCOMING APPOINTMENT
        </Text>

        <View style={styles.appointmentCard}>
          {dashboard.upcomingAppointment ? (
            <>
              <Text style={styles.appointmentDoctor}>
                {dashboard.upcomingAppointment.doctorName}
              </Text>

              <Text>
                {dashboard.upcomingAppointment.clinicName}
              </Text>

              <Text>
                {dashboard.upcomingAppointment.reason}
              </Text>

              {dashboard.upcomingAppointment.appointmentDate && (
                <Text style={styles.appointmentDate}>
                  {new Date(
                    dashboard.upcomingAppointment.appointmentDate,
                  ).toLocaleString()}
                </Text>
              )}
            </>
          ) : (
            <Text>No upcoming appointments.</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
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

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
  },

  logo: {
    color: '#0C7C69',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: 2,
  },

  profileIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#0C7C69',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileIconText: {
    color: 'white',
    fontSize: 18,
    fontWeight: '800',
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
    marginTop: 5,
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

  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
    marginBottom: 4,
  },

  actionCard: {
    backgroundColor: 'white',
    width: '48%',
    minHeight: 125,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E5EFEB',
  },

  actionIcon: {
    fontSize: 28,
    marginBottom: 10,
  },

  actionTitle: {
    color: '#163F36',
    fontSize: 15,
    fontWeight: '800',
  },

  actionSubtitle: {
    color: '#789189',
    fontSize: 12,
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
    backgroundColor: '#DDF2EB',
    borderRadius: 16,
    padding: 18,
  },

  weatherTitle: {
    color: '#30554C',
    fontWeight: '800',
  },

  weatherValue: {
    color: '#163F36',
    fontSize: 32,
    fontWeight: '800',
    marginTop: 8,
  },

  weatherDetails: {
    color: '#607B73',
    marginTop: 3,
  },

  weatherSuggestion: {
    color: '#0C7C69',
    fontWeight: '700',
    marginTop: 12,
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
    marginBottom: 30,
  },

  appointmentDoctor: {
    color: '#163F36',
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 5,
  },

  appointmentDate: {
    color: '#0C7C69',
    fontWeight: '700',
    marginTop: 8,
  },

  error: {
    color: 'red',
    fontSize: 16,
    marginBottom: 8,
  },
});