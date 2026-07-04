import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { DrawerActions, useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { AppHeader } from '@/components/app-header';
import { SectionCard } from '@/components/section-card';
import { useAppState } from '@/contexts/app-state';

type Ingredient = {
  id: string;
  label: string;
};

const ingredientList: Ingredient[] = [
  { id: 'avocado', label: '1 cup Fresh Avocado (sliced)' },
  { id: 'quinoa', label: '1/2 cup Quinoa or Brown Rice (cooked)' },
  { id: 'tomatoes', label: '1/2 cup Cherry Tomatoes (halved)' },
  { id: 'protein', label: '100g Grilled Chicken Breast or Tofu' },
  { id: 'dressing', label: '1 tbsp Olive Oil & Lemon juice dressing' },
  { id: 'salt', label: 'A pinch of Salt and Black Pepper' },
];

const steps = [
  'Prepare the base by placing the cooked quinoa or brown rice into a clean presentation bowl.',
  'Arrange the sliced fresh avocado, halved cherry tomatoes, and grilled chicken breast evenly on top of the base.',
  'Drizzle the mixture with olive oil and fresh lemon juice dressing for a refreshing zest.',
  'Season with a pinch of salt and cracked black pepper according to your taste preferences.',
  'Serve immediately and enjoy your ultimate nutrient-dense post-workout meal.',
];

export default function RecipeDetailsScreen() {
  const { colors } = useAppState();
  const navigation = useNavigation();
  const router = useRouter();
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}> 
      <AppHeader
        title="News Feed - Fitness"
        onMenuPress={() => navigation.dispatch(DrawerActions.openDrawer())}
      />

      <Pressable
        onPress={() => router.back()}
        style={[styles.backRow, { borderBottomColor: colors.border, backgroundColor: colors.primary }]}>
        <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
        <Text style={styles.backText}>Back Special Recipe</Text>
      </Pressable>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <SectionCard style={styles.titleCard}>
          <Text style={[styles.recipeTitle, { color: colors.text }]}>Premium Healthy Avocado & Quinoa Bowl 🥗</Text>
          <Text style={[styles.description, { color: colors.mutedText }]}>
            A perfect balance of healthy fats, complex carbohydrates, and lean protein designed to refuel your body.
          </Text>
        </SectionCard>

        <View style={styles.nutritionRow}>
          <SectionCard style={styles.nutritionCard}>
            <Ionicons name="time-outline" size={20} color={colors.primary} />
            <Text style={[styles.nutritionValue, { color: colors.text }]}>15 Mins</Text>
            <Text style={[styles.nutritionLabel, { color: colors.mutedText }]}>PREP TIME</Text>
          </SectionCard>
          <SectionCard style={styles.nutritionCard}>
            <MaterialCommunityIcons name="fire" size={20} color="#E53935" />
            <Text style={[styles.nutritionValue, { color: colors.text }]}>350 kcal</Text>
            <Text style={[styles.nutritionLabel, { color: colors.mutedText }]}>CALORIES</Text>
          </SectionCard>
          <SectionCard style={styles.nutritionCard}>
            <Ionicons name="medal-outline" size={20} color="#16A34A" />
            <Text style={[styles.nutritionValue, { color: colors.text }]}>High</Text>
            <Text style={[styles.nutritionLabel, { color: colors.mutedText }]}>PROTEIN</Text>
          </SectionCard>
        </View>

        <SectionCard style={styles.ingredientsCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Ingredients Checklist</Text>
          <Text style={[styles.sectionSubtitle, { color: colors.mutedText }]}>Tap ingredients to check off what you have:</Text>

          {ingredientList.map((ingredient) => {
            const done = Boolean(checked[ingredient.id]);
            return (
              <Pressable
                key={ingredient.id}
                onPress={() => setChecked((prev) => ({ ...prev, [ingredient.id]: !prev[ingredient.id] }))}
                style={[styles.ingredientRow, { borderTopColor: colors.border }]}>
                <Ionicons
                  name={done ? 'checkbox' : 'square-outline'}
                  size={24}
                  color={done ? '#16A34A' : colors.mutedText}
                />
                <Text
                  style={[
                    styles.ingredientText,
                    { color: colors.text },
                    done ? { textDecorationLine: 'line-through', color: colors.mutedText } : null,
                  ]}>
                  {ingredient.label}
                </Text>
              </Pressable>
            );
          })}
        </SectionCard>

        <SectionCard style={styles.stepsCard}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Preparation Steps</Text>
          {steps.map((step, index) => (
            <View key={step} style={styles.stepRow}>
              <View style={[styles.stepIndex, { backgroundColor: colors.primary }]}>
                <Text style={styles.stepIndexText}>{index + 1}</Text>
              </View>
              <Text style={[styles.stepText, { color: colors.text }]}>{step}</Text>
            </View>
          ))}
        </SectionCard>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  backRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 11,
    borderBottomWidth: 1,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '700',
    marginLeft: 2,
  },
  content: {
    padding: 12,
    paddingBottom: 24,
  },
  titleCard: {
    padding: 14,
    marginBottom: 10,
  },
  recipeTitle: {
    fontSize: 30,
    lineHeight: 36,
    fontWeight: '800',
  },
  description: {
    marginTop: 10,
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '500',
  },
  nutritionRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 10,
  },
  nutritionCard: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
  },
  nutritionValue: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: '800',
  },
  nutritionLabel: {
    marginTop: 2,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  ingredientsCard: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: '800',
  },
  sectionSubtitle: {
    marginTop: 2,
    fontSize: 14,
    marginBottom: 8,
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderTopWidth: 1,
    paddingVertical: 10,
  },
  ingredientText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
  stepsCard: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 10,
  },
  stepIndex: {
    width: 25,
    height: 25,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 3,
  },
  stepIndexText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  stepText: {
    flex: 1,
    fontSize: 16,
    lineHeight: 24,
  },
});
