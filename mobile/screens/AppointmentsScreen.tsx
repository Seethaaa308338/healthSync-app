import { useEffect, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';

const API_URL = 'http://10.0.2.2:3000';

type AppointmentsScreenProps = {
  userId: string;
  onBack: () => void;
};

type ClinicResult = {
  id: number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  type: string;
};

export default function AppointmentsScreen({
  userId,
  onBack,
}: AppointmentsScreenProps) {
  const [appointments, setAppointments] = useState<any[]>([]);

  const [doctorName, setDoctorName] = useState('');
  const [clinicName, setClinicName] = useState('');
  const [reason, setReason] = useState('');

  const [clinicSearch, setClinicSearch] = useState('');
  const [clinicResults, setClinicResults] = useState<ClinicResult[]>([]);
  const [searchingClinics, setSearchingClinics] = useState(false);

  const [loading, setLoading] = useState(false);

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const loadAppointments = async () => {
    const response = await fetch(`${API_URL}/appointments/${userId}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error('Could not load appointments');
    }

    setAppointments(data);
  };

  useEffect(() => {
    loadAppointments().catch(() => {
      Alert.alert('Error', 'Could not load appointments.');
    });
  }, [userId]);

  const searchClinics = async () => {
    if (!clinicSearch.trim()) {
      Alert.alert('Enter clinic', 'Type a clinic or hospital name.');
      return;
    }

    setSearchingClinics(true);

    try {
      const response = await fetch(
        `${API_URL}/integrations/clinics/search?query=${encodeURIComponent(
          clinicSearch.trim(),
        )}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error('Could not search clinics');
      }

      setClinicResults(data.clinics ?? []);

      if (!data.clinics?.length) {
        Alert.alert('No results', 'No clinics were found.');
      }
    } catch {
      Alert.alert('Error', 'Could not search for clinics.');
    } finally {
      setSearchingClinics(false);
    }
  };

  const selectClinic = (clinic: ClinicResult) => {
    setClinicName(clinic.name);
    setClinicSearch(clinic.name);
    setClinicResults([]);
  };

  const handleDateChange = (_event: any, date?: Date) => {
    setShowDatePicker(false);

    if (date) {
      setSelectedDate(date);
      setShowTimePicker(true);
    }
  };

  const handleTimeChange = (_event: any, time?: Date) => {
    setShowTimePicker(false);

    if (time) {
      const updatedDate = new Date(selectedDate);

      updatedDate.setHours(
        time.getHours(),
        time.getMinutes(),
        0,
        0,
      );

      setSelectedDate(updatedDate);
    }
  };

  const addAppointment = async () => {
    if (!doctorName || !clinicName || !reason) {
      Alert.alert('Missing details', 'Please fill in all fields.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/appointments/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          doctorName,
          clinicName,
          appointmentDate: selectedDate.toISOString(),
          reason,
        }),
      });

      if (!response.ok) {
        throw new Error('Could not add appointment');
      }

      setDoctorName('');
      setClinicName('');
      setClinicSearch('');
      setReason('');
      setClinicResults([]);

      await loadAppointments();

      Alert.alert('Success', 'Appointment added.');
    } catch {
      Alert.alert('Error', 'Could not add appointment.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Pressable onPress={onBack}>
        <Text style={styles.back}>← Back to dashboard</Text>
      </Pressable>

      <Text style={styles.heading}>Appointments</Text>

      <Text style={styles.subtitle}>
        Keep track of your upcoming medical visits.
      </Text>

      <View style={styles.formCard}>
        <Text style={styles.label}>Doctor name</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: Dr Sarah Wilson"
          value={doctorName}
          onChangeText={setDoctorName}
        />

        <Text style={styles.label}>Search nearby clinic</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: hospital or clinic"
          value={clinicSearch}
          onChangeText={setClinicSearch}
        />

        <Pressable
          style={styles.searchButton}
          onPress={searchClinics}
        >
          <Text style={styles.buttonText}>
            {searchingClinics
              ? 'Searching...'
              : 'Search clinics in Trivandrum'}
          </Text>
        </Pressable>

        {clinicResults.map((clinic) => (
          <Pressable
            key={clinic.id}
            style={styles.resultCard}
            onPress={() => selectClinic(clinic)}
          >
            <Text style={styles.resultName}>{clinic.name}</Text>

            <Text style={styles.resultAddress}>
              {clinic.address}
            </Text>

            <Text style={styles.selectText}>Tap to select</Text>
          </Pressable>
        ))}

        <Text style={styles.label}>Selected clinic</Text>

        <TextInput
          style={styles.input}
          placeholder="Clinic name"
          value={clinicName}
          onChangeText={setClinicName}
        />

        <Text style={styles.label}>Reason</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: General check-up"
          value={reason}
          onChangeText={setReason}
        />

        <Text style={styles.label}>
          Appointment date and time
        </Text>

        <Pressable
          style={styles.dateButton}
          onPress={() => setShowDatePicker(true)}
        >
          <Text style={styles.dateText}>
            {selectedDate.toLocaleString()}
          </Text>
        </Pressable>

        {showDatePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="date"
            display="default"
            minimumDate={new Date()}
            onChange={handleDateChange}
          />
        )}

        {showTimePicker && (
          <DateTimePicker
            value={selectedDate}
            mode="time"
            display="default"
            onChange={handleTimeChange}
          />
        )}

        <Pressable style={styles.button} onPress={addAppointment}>
          <Text style={styles.buttonText}>
            {loading ? 'Adding...' : 'Add appointment'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>
        UPCOMING APPOINTMENTS
      </Text>

      {appointments.length === 0 ? (
        <Text style={styles.emptyText}>
          No upcoming appointments.
        </Text>
      ) : (
        appointments.map((appointment) => (
          <View
            style={styles.appointmentCard}
            key={appointment._id}
          >
            <Text style={styles.doctor}>
              {appointment.doctorName}
            </Text>

            <Text>{appointment.clinicName}</Text>
            <Text>{appointment.reason}</Text>

            <Text style={styles.date}>
              {new Date(
                appointment.appointmentDate,
              ).toLocaleString()}
            </Text>
          </View>
        ))
      )}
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

  formCard: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 18,
    marginTop: 24,
  },

  label: {
    color: '#30554C',
    fontWeight: '700',
    marginTop: 10,
    marginBottom: 6,
  },

  input: {
    backgroundColor: '#F2F7F4',
    borderRadius: 10,
    padding: 13,
    fontSize: 16,
  },

  searchButton: {
    backgroundColor: '#4C8D80',
    borderRadius: 10,
    padding: 13,
    alignItems: 'center',
    marginTop: 14,
  },

  button: {
    backgroundColor: '#0C7C69',
    borderRadius: 10,
    padding: 14,
    alignItems: 'center',
    marginTop: 20,
  },

  buttonText: {
    color: 'white',
    fontWeight: '800',
  },

  resultCard: {
    backgroundColor: '#E5F3EF',
    borderRadius: 12,
    padding: 14,
    marginTop: 12,
  },

  resultName: {
    color: '#163F36',
    fontWeight: '800',
    fontSize: 16,
  },

  resultAddress: {
    color: '#607B73',
    fontSize: 12,
    marginTop: 5,
    lineHeight: 18,
  },

  selectText: {
    color: '#0C7C69',
    fontWeight: '800',
    marginTop: 8,
  },

  dateButton: {
    backgroundColor: '#F2F7F4',
    borderRadius: 10,
    padding: 14,
  },

  dateText: {
    color: '#30554C',
    fontSize: 15,
  },

  sectionTitle: {
    color: '#658078',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 26,
    marginBottom: 10,
  },

  appointmentCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },

  doctor: {
    color: '#163F36',
    fontWeight: '800',
    fontSize: 16,
    marginBottom: 5,
  },

  date: {
    color: '#0C7C69',
    fontWeight: '700',
    marginTop: 8,
  },

  emptyText: {
    color: '#607B73',
    marginBottom: 30,
  },
});