import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/theme';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import type { Product } from '@/data/products';
import type { Category, CategoryRow } from '@/types/category';
import { getSupabase } from '../../../utils/supabase';

type CategoryState =
  | { id: string; status: 'ready'; category: Category | null }
  | { id: string; status: 'error'; message: string };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const validId = typeof id === 'string' && /^[1-9]\d{0,9}$/.test(id) && Number(id) <= 2147483647;
  const [result, setResult] = useState<CategoryState>();
  const current = result?.id === id ? result : undefined;
  const category = current?.status === 'ready' ? current.category : null;

  // A9 only: use the live row for navigation, then match the original local products.
  const localCategory = category && categories.find((item) => (
    item.name === category.name || category.image.endsWith(`/${item.image}.jpg`)
  ));
  const categoryProducts = products.filter((product) => product.categoryId === localCategory?.id);

  useEffect(() => {
    if (!validId) return;
    let active = true;

    async function loadCategory() {
      try {
        const { data, error } = await getSupabase()
          .from('category')
          .select('id,name,image')
          .eq('id', Number(id))
          .maybeSingle()
          .overrideTypes<CategoryRow, { merge: false }>();

        if (error) throw new Error(error.message);
        if (active) {
          setResult({
            id,
            status: 'ready',
            category: data ? { ...data, id: String(data.id) } : null,
          });
        }
      } catch (error) {
        if (active) {
          setResult({
            id,
            status: 'error',
            message: error instanceof Error ? error.message : 'Please reopen this category.',
          });
        }
      }
    }

    void loadCategory();
    return () => { active = false; };
  }, [id, validId]);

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
      ) : validId && !current ? (
        <View style={styles.content}>
          <ActivityIndicator color={colors.green} />
          <Text style={styles.description}>Loading category…</Text>
        </View>
      ) : current?.status === 'error' ? (
        <View style={styles.content}>
          <Text accessibilityRole="header" style={styles.title}>Could not load category</Text>
          <Text accessibilityRole="alert" style={styles.description}>{current.message}</Text>
        </View>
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
