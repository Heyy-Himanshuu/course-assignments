import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset, Colors, Spacing } from '@/constants/theme';

export default function ExploreScreen() {
  return (
    <SafeAreaView style={styles.screen} edges={['top']}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.intro}>How CampusStore fits into a day on campus.</Text>

        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Before a 9 AM lecture</Text>
          <Text style={styles.tipText}>Pick up a notebook and a pen from Stationery.</Text>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Between classes</Text>
          <Text style={styles.tipText}>Snacks and a refillable bottle keep you going.</Text>
        </View>
        <View style={styles.tipCard}>
          <Text style={styles.tipTitle}>Back at the hostel</Text>
          <Text style={styles.tipText}>Room Essentials covers lamps, hangers and extension boards.</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  content: {
    padding: Spacing.three,
    paddingBottom: BottomTabInset + Spacing.four,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
  },
  intro: {
    fontSize: 15,
    color: Colors.textMuted,
    marginTop: Spacing.one,
    marginBottom: Spacing.three,
  },
  tipCard: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: Colors.border,
    padding: Spacing.three,
    marginBottom: Spacing.two,
  },
  tipTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.navy,
  },
  tipText: {
    fontSize: 14,
    color: Colors.textMuted,
    marginTop: Spacing.one,
  },
});
