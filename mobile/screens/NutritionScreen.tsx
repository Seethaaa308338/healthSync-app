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

type FoodResult = {
  code: string;
  name: string;
  brand: string;
  imageUrl: string | null;
  calories: number | null;
  protein: number | null;
  carbohydrates: number | null;
  fat: number | null;
};

export default function NutritionScreen({
  userId,
  onBack,
}: NutritionScreenProps) {
  const [entries, setEntries] = useState<any[]>([]);

  const [foodName, setFoodName] = useState('');
  const [calories, setCalories] = useState('');
  const [protein, setProtein] = useState('');
  const [carbohydrates, setCarbohydrates] = useState('');

  const [foodResults, setFoodResults] = useState<FoodResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [loading, setLoading] = useState(false);

  const loadNutrition = async () => {
    const response = await fetch(`${API_URL}/nutrition/${userId}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error('Could not load nutrition entries');
    }

    setEntries(data);
  };

  useEffect(() => {
    loadNutrition().catch(() => {
      Alert.alert('Error', 'Could not load nutrition entries.');
    });
  }, [userId]);

  const searchFood = async () => {
    if (!foodName.trim()) {
      Alert.alert('Enter food', 'Type a food name before searching.');
      return;
    }

    setSearching(true);

    try {
      const response = await fetch(
        `${API_URL}/integrations/food/search?query=${encodeURIComponent(
          foodName.trim(),
        )}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error('Could not search food database');
      }

      setFoodResults(data.products ?? []);

      if (!data.products?.length) {
        Alert.alert('No results', 'No matching foods were found.');
      }
    } catch {
      Alert.alert('Error', 'Could not search the food database.');
    } finally {
      setSearching(false);
    }
  };

  const selectFood = (food: FoodResult) => {
    setFoodName(food.name);
    setCalories(
      food.calories !== null ? String(Math.round(food.calories)) : '',
    );
    setProtein(
      food.protein !== null ? String(Math.round(food.protein)) : '',
    );
    setCarbohydrates(
      food.carbohydrates !== null
        ? String(Math.round(food.carbohydrates))
        : '',
    );

    setFoodResults([]);
  };

  const addFood = async () => {
    if (!foodName || !calories) {
      Alert.alert('Missing details', 'Enter the food name and calories.');
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/nutrition/${userId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          foodName,
          calories: Number(calories),
          protein: protein ? Number(protein) : 0,
          carbs: carbohydrates ? Number(carbohydrates) : 0,
          mealType: 'other',
        }),
      });

      if (!response.ok) {
        throw new Error('Could not add food');
      }

      setFoodName('');
      setCalories('');
      setProtein('');
      setCarbohydrates('');

      await loadNutrition();

      Alert.alert('Success', 'Food entry added.');
    } catch {
      Alert.alert('Error', 'Could not add food entry.');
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

      <Text style={styles.subtitle}>
        Search a food database or add your own meal.
      </Text>

      <View style={styles.formCard}>
        <Text style={styles.label}>Food name</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: milk"
          value={foodName}
          onChangeText={setFoodName}
        />

        <Pressable style={styles.searchButton} onPress={searchFood}>
          <Text style={styles.buttonText}>
            {searching ? 'Searching...' : 'Search food database'}
          </Text>
        </Pressable>

        {foodResults.map((food) => (
          <Pressable
            key={food.code || food.name}
            style={styles.resultCard}
            onPress={() => selectFood(food)}
          >
            <Text style={styles.resultName}>{food.name}</Text>

            {food.brand ? (
              <Text style={styles.resultBrand}>{food.brand}</Text>
            ) : null}

            <Text style={styles.resultDetails}>
              Calories: {food.calories ?? 'N/A'} kcal | Protein:{' '}
              {food.protein ?? 'N/A'} g
            </Text>

            <Text style={styles.selectText}>Tap to select</Text>
          </Pressable>
        ))}

        <Text style={styles.label}>Calories</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: 420"
          keyboardType="numeric"
          value={calories}
          onChangeText={setCalories}
        />

        <Text style={styles.label}>Protein</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: 25"
          keyboardType="numeric"
          value={protein}
          onChangeText={setProtein}
        />

        <Text style={styles.label}>Carbohydrates</Text>

        <TextInput
          style={styles.input}
          placeholder="Example: 30"
          keyboardType="numeric"
          value={carbohydrates}
          onChangeText={setCarbohydrates}
        />

        <Pressable style={styles.button} onPress={addFood}>
          <Text style={styles.buttonText}>
            {loading ? 'Adding...' : 'Add food'}
          </Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>RECENT FOOD</Text>

      {entries.length === 0 ? (
        <Text style={styles.emptyText}>No food entries yet.</Text>
      ) : (
        entries.map((entry) => (
          <View style={styles.entryCard} key={entry._id}>
            <Text style={styles.foodName}>{entry.foodName}</Text>

            <Text style={styles.foodDetails}>
              {entry.calories} calories
            </Text>

            <Text style={styles.foodDetails}>
              Protein: {entry.protein ?? 0} g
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

  resultBrand: {
    color: '#607B73',
    marginTop: 3,
  },

  resultDetails: {
    color: '#30554C',
    marginTop: 8,
    fontSize: 12,
  },

  selectText: {
    color: '#0C7C69',
    fontWeight: '800',
    marginTop: 8,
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

  emptyText: {
    color: '#607B73',
    marginBottom: 30,
  },
});