import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

type ProfileScreenProps = {
  userName: string;
  email: string;
  age?: number;
  gender?: string;
  weight?: number;
  height?: number;
  healthGoal?: string;
  onBack: () => void;
  onLogout: () => void;
};

export default function ProfileScreen({
  userName,
  email,
  age,
  gender,
  weight,
  height,
  healthGoal,
  onBack,
  onLogout,
}: ProfileScreenProps) {
  const firstLetter = userName
    ? userName.charAt(0).toUpperCase()
    : 'U';

  return (
    <ScrollView style={styles.container}>
      <Pressable onPress={onBack}>
        <Text style={styles.back}>← Back to dashboard</Text>
      </Pressable>

      <Text style={styles.heading}>My Profile</Text>

      <Text style={styles.subtitle}>
        Your HealthSync account information.
      </Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{firstLetter}</Text>
        </View>

        <Text style={styles.profileName}>
          {userName || 'HealthSync User'}
        </Text>

        <Text style={styles.profileEmail}>
          {email || 'Email not available'}
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.label}>Full name</Text>
        <Text style={styles.value}>
          {userName || 'Not available'}
        </Text>

        <Text style={styles.label}>Email address</Text>
        <Text style={styles.value}>
          {email || 'Not available'}
        </Text>

        <Text style={styles.label}>Age</Text>
        <Text style={styles.value}>
          {age ? `${age} years` : 'Not available'}
        </Text>

        <Text style={styles.label}>Gender</Text>
        <Text style={styles.value}>
          {gender || 'Not available'}
        </Text>

        <Text style={styles.label}>Weight</Text>
        <Text style={styles.value}>
          {weight ? `${weight} kg` : 'Not available'}
        </Text>

        <Text style={styles.label}>Height</Text>
        <Text style={styles.value}>
          {height ? `${height} cm` : 'Not available'}
        </Text>

        <Text style={styles.label}>Health goal</Text>
        <Text style={styles.value}>
          {healthGoal || 'General wellness'}
        </Text>
      </View>

      <Pressable style={styles.logoutButton} onPress={onLogout}>
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#F4F8F6',
  },

  back: {
    color: '#0C7C69',
    fontWeight: '700',
    marginTop: 20,
  },

  heading: {
    color: '#163F36',
    fontSize: 30,
    fontWeight: '800',
    marginTop: 24,
  },

  subtitle: {
    color: '#607B73',
    marginTop: 5,
  },

  profileCard: {
    backgroundColor: '#0C7C69',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginTop: 24,
  },

  avatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#DDF2EB',
    justifyContent: 'center',
    alignItems: 'center',
  },

  avatarText: {
    color: '#0C7C69',
    fontSize: 30,
    fontWeight: '800',
  },

  profileName: {
    color: 'white',
    fontSize: 22,
    fontWeight: '800',
    marginTop: 12,
  },

  profileEmail: {
    color: '#DDF2EB',
    marginTop: 5,
  },

  infoCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    marginTop: 18,
  },

  label: {
    color: '#789189',
    fontSize: 13,
    marginTop: 12,
  },

  value: {
    color: '#163F36',
    fontSize: 17,
    fontWeight: '700',
    marginTop: 4,
  },

  logoutButton: {
    backgroundColor: '#B42318',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
    marginTop: 22,
    marginBottom: 35,
  },

  logoutText: {
    color: 'white',
    fontWeight: '800',
  },
});