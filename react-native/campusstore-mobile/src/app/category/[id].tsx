import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { Colors, Spacing } from '@/constants/theme';
import { categories } from '@/data/categories';
import { Product, products } from '@/data/products';

export default function CategoryScreen() {
  // The [id] part of the URL arrives here, e.g. /category/2 gives id "2".
  const { id } = useLocalSearchParams<{ id: string }>();

  // find returns the one matching category, or undefined for an unknown id.
  const category = categories.find((item) => item.id === id);

  // filter returns every product that belongs to this category.
  const categoryProducts = products.filter((product) => product.categoryId === id);

  // No cart in this project: ADD only confirms which product was pressed.
  const handleAdd = (product: Product) => {
    Alert.alert('Cart coming soon', `${product.name} will be added once the cart is ready.`);
  };

  // Case 1: the id does not belong to any category.
  if (!category) {
    return (
      <SafeAreaView style={styles.screen} edges={['bottom']}>
        <Stack.Screen options={{ title: 'Category' }} />
        <View style={styles.notFoundCard}>
          <Text style={styles.notFoundTitle}>Category not found</Text>
          <Text style={styles.body}>
            There is no category with ID "{id}". Go back to Home and pick one from the list.
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // Case 2: a real category. If it has no products, FlatList shows
  // ListEmptyComponent instead of rows.
  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <Stack.Screen options={{ title: category.name }} />

      <FlatList
        data={categoryProducts}
        renderItem={({ item }) => <ProductCard product={item} onAdd={handleAdd} />}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>{category.name}</Text>
            <Text style={styles.count}>
              {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
            </Text>
          </View>
        }
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>Nothing here yet</Text>
            <Text style={styles.body}>
              {category.name} is a real category, but no products have been stocked in it so far.
              Check back soon.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: Colors.cream,
  },
  listContent: {
    flexGrow: 1,
    padding: Spacing.three,
  },
  row: {
    justifyContent: 'space-between',
  },
  header: {
    marginBottom: Spacing.three,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  count: {
    fontSize: 13,
    color: Colors.textMuted,
    marginTop: Spacing.one,
  },
  emptyCard: {
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: Colors.border,
    padding: Spacing.four,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.navy,
  },
  notFoundCard: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.danger,
    padding: Spacing.four,
    margin: Spacing.three,
  },
  notFoundTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.danger,
  },
  body: {
    fontSize: 15,
    lineHeight: 21,
    color: Colors.textMuted,
    marginTop: Spacing.two,
  },
});
