import { Stack, useLocalSearchParams } from 'expo-router';
import { Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import type { Product } from '@/data/products';

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const category = categories.find((item) => item.id === id);
  const categoryProducts = products.filter((product) => product.categoryId === id);

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart coming soon.');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: category?.name ?? 'Category' }} />
      {category ? (
        <FlatList
          data={categoryProducts}
          renderItem={({ item }) => (
            <View style={styles.productCell}>
              <ProductCard product={item} onAdd={handleAdd} />
            </View>
          )}
          keyExtractor={(item) => item.id}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text accessibilityRole="header" style={styles.title}>{category.name}</Text>
              <Text style={styles.description}>
                {categoryProducts.length} {categoryProducts.length === 1 ? 'item' : 'items'}
              </Text>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.empty}>
              <Text accessibilityRole="header" style={styles.emptyTitle}>No products yet</Text>
              <Text style={styles.description}>Check back for items in this category.</Text>
            </View>
          }
        />
      ) : (
        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>Category not found</Text>
          <Text style={styles.description}>Go back to Home to choose a category.</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    width: '100%',
    maxWidth: 640,
    alignSelf: 'center',
    padding: 20,
    gap: 8,
  },
  listHeader: {
    gap: 3,
    marginBottom: 4,
  },
  productRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  productCell: {
    width: '48.5%',
  },
  title: {
    color: colors.ink,
    fontSize: 28,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  empty: {
    backgroundColor: colors.mint,
    borderRadius: 16,
    padding: 16,
    gap: 4,
  },
  emptyTitle: {
    color: colors.ink,
    fontSize: 17,
    fontWeight: '700',
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 23,
  },
});
