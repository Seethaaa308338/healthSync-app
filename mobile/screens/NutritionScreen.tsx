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

const API_URL = 'http://10.0.2.2:3000';

type NutritionScreenProps = {
  userId: string;
  onBack: () => void;
};

export default function NutritionScreen({
  userId,
  onBack,
}: NutritionScreenProps) {
  const [entries, setEntries] = useState<any[]>([]);
  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [loading, setLoading] = useState(false);

  const loadNutrition = async () => {
    const response = await fetch(`${API_URL}/nutrition/${userId}`);
    const data = await response.json();
    setEntries(data);
  };

  useEffect(() => {
    loadNutrition();
  }, []);

  const addFood = async () => {
    if (!foodName || !calories) {
      Alert.alert('Missing details', 'Enter the food name and calories.');
      return;
    }

    setLoading(true);

    try {
      await fetch(`${API_URL}/nutrition/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          foodName,
          calories: Number(calories),
          mealType: 'other',
        }),
      });

      setFoodName('');
      setCalories('');
      await loadNutrition();

      Alert.alert('Success', 'Food entry added.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Pressable onPress={onBack}>
        <Text style={styles.back}>← Back to dashboard</Text>
      </Pressable>

      <Text style={styles.heading}>Nutrition</Text>
      <Text style={styles.subtitle}>Track what you eat today.</Text>

      <View style={styles.formCard}>
        <Text style={styles.label}>Food name</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: Chicken salad"
          value={foodName}
          onChangeText={setFoodName}
        />

        <Text style={styles.label}>Calories</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: 420"
          keyboardType="numeric"
          value={calories}
          onChangeText={setCalories}
        />

        <Pressable style={styles.button} onPress={addFood}>
          <Text style={styles.buttonText}>
            {loading ? 'Adding...' : 'Add food'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>RECENT FOOD</Text>

      {entries.map((entry) => (
        <View style={styles.entryCard} key={entry._id}>
          <Text style={styles.foodName}>{entry.foodName}</Text>
          <Text style={styles.foodDetails}>
            {entry.calories} calories
          </Text>
        </View>
      ))}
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

  sectionTitle: {
    color: '#658078',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 1,
    marginTop: 26,
    marginBottom: 10,
  },

  entryCard: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
  },

  foodName: {
    color: '#163F36',
    fontWeight: '800',
    fontSize: 16,
  },

  foodDetails: {
    color: '#607B73',
    marginTop: 4,
  },
});