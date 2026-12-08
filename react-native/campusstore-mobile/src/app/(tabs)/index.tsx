import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { BottomTabInset, Colors, Spacing } from '@/constants/theme';
import { categories, Category } from '@/data/categories';

export default function HomeScreen() {
  // Controlled input: the text box always shows what is in this state.
  const [searchQuery, setSearchQuery] = useState('');
  const trimmedQuery = searchQuery.trim();

  const router = useRouter();

  // One dynamic screen handles every category; we only pass the id.
  const handleCategoryPress = (category: Category) => {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  };

  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      {/* Header: brand on the left, campus location on the right */}
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View style={styles.brand}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>
          <View style={styles.locationPill}>
            <Text style={styles.locationLabel}>Delivering to</Text>
            <Text style={styles.locationText}>North Campus, Block C</Text>
          </View>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, bottles..."
            placeholderTextColor={Colors.textMuted}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <Pressable
              style={styles.clearButton}
              onPress={() => setSearchQuery('')}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>Clear</Text>
            </Pressable>
          )}
        </View>

        {trimmedQuery.length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {trimmedQuery}</Text>
        )}
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.sectionTitle}>Shop by Category</Text>
        <Text style={styles.sectionIntro}>
          Everything a student needs between the hostel and the lecture hall: stationery, snacks,
          study gear, bottles and room essentials.
        </Text>

        <View style={styles.grid}>
          {categories.map((category) => (
            <CategoryCard key={category.id} category={category} onPress={handleCategoryPress} />
          ))}
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Open on campus</Text>
          <Text style={styles.infoText}>Monday to Saturday, 8 AM to 9 PM, next to the library.</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Exam week picks</Text>
          <Text style={styles.infoText}>Highlighters, sticky notes and coffee sachets are popular right now.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.navy,
  },
  header: {
    backgroundColor: Colors.navy,
    paddingHorizontal: Spacing.three,
    paddingTop: Spacing.two,
    paddingBottom: Spacing.three,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.two,
  },
  brand: {
    flex: 1,
  },
  appName: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.card,
  },
  tagline: {
    fontSize: 14,
    color: Colors.amber,
    marginTop: 2,
  },
  locationPill: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 12,
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.two,
    alignItems: 'flex-end',
  },
  locationLabel: {
    fontSize: 11,
    color: '#C9D3E0',
  },
  locationText: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.card,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 12,
    marginTop: Spacing.three,
  },
  searchInput: {
    flex: 1,
    paddingHorizontal: Spacing.three,
    paddingVertical: 12,
    fontSize: 15,
    color: Colors.text,
  },
  clearButton: {
    paddingHorizontal: Spacing.three,
    paddingVertical: 12,
  },
  clearText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.navy,
  },
  searchPreview: {
    fontSize: 14,
    color: Colors.card,
    marginTop: Spacing.two,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  content: {
    flexGrow: 1,
    backgroundColor: Colors.cream,
    padding: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 20,
    color: Colors.textMuted,
    marginTop: Spacing.one,
    marginBottom: Spacing.three,
  },
  infoCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.three,
    marginBottom: Spacing.two,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.navy,
  },
  infoText: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: Spacing.one,
  },
});
