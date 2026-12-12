import { Stack, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ProductCard from '@/components/ProductCard';
import { colors } from '@/constants/theme';
import type { Category, CategoryRow } from '@/types/category';
import type { Product, ProductRow } from '@/types/product';
import { getSupabase } from '../../../utils/supabase';

type CatalogueState =
  | { status: 'loading' }
  | { status: 'not-found' }
  | { status: 'error'; message: string }
  | { status: 'ready'; category: Category; products: Product[] };

type GridCell = { key: string; product: Product | null };

export default function CategoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const categoryId = typeof id === 'string' && /^[1-9]\d{0,9}$/.test(id) && Number(id) <= 2147483647
    ? Number(id)
    : null;

  return <CategoryDetails key={categoryId} categoryId={categoryId} />;
}

function CategoryDetails({ categoryId }: { categoryId: number | null }) {
  const [catalogue, setCatalogue] = useState<CatalogueState>({
    status: categoryId === null ? 'not-found' : 'loading',
  });

  useEffect(() => {
    if (categoryId === null) return;
    let active = true;

    async function loadCatalogue(id: number) {
      try {
        const supabase = getSupabase();
        const [categoryResult, productsResult] = await Promise.all([
          supabase
            .from('category')
            .select('id,name,image')
            .eq('id', id)
            .maybeSingle()
            .overrideTypes<CategoryRow, { merge: false }>(),
          supabase
            .from('products')
            .select('id,name,image,category_id,quantity,price')
            .eq('category_id', id)
            .order('id')
            .overrideTypes<ProductRow[], { merge: false }>(),
        ]);

        if (categoryResult.error) throw new Error(categoryResult.error.message);
        if (productsResult.error) throw new Error(productsResult.error.message);
        if (!active) return;

        const row = categoryResult.data;
        if (!row) {
          setCatalogue({ status: 'not-found' });
          return;
        }

        setCatalogue({
          status: 'ready',
          category: { ...row, id: String(row.id) },
          products: productsResult.data.map((product) => ({
            ...product,
            id: String(product.id),
            category_id: String(product.category_id),
            price: Number(product.price),
          })),
        });
      } catch (error) {
        if (active) {
          setCatalogue({
            status: 'error',
            message: error instanceof Error ? error.message : 'Please reopen this category.',
          });
        }
      }
    }

    void loadCatalogue(categoryId);
    return () => { active = false; };
  }, [categoryId]);

  const products = catalogue.status === 'ready' ? catalogue.products : [];
  const grid: GridCell[] = products.map((product) => ({ key: product.id, product }));
  if (grid.length % 2 === 1) {
    grid.push({ key: 'empty-column', product: null });
  }

  function handleAdd(product: Product) {
    Alert.alert(product.name, 'Cart coming soon.');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['bottom', 'left', 'right']}>
      <Stack.Screen options={{ title: catalogue.status === 'ready' ? catalogue.category.name : 'Category' }} />
      {catalogue.status === 'ready' ? (
        <FlatList
          data={grid}
          renderItem={({ item }) => (
            <View style={styles.productCell}>
              {item.product && <ProductCard product={item.product} onAdd={handleAdd} />}
            </View>
          )}
          keyExtractor={(item) => item.key}
          numColumns={2}
          columnWrapperStyle={styles.productRow}
          contentContainerStyle={styles.content}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text accessibilityRole="header" style={styles.title}>{catalogue.category.name}</Text>
              <Text style={styles.description}>
                {products.length} {products.length === 1 ? 'item' : 'items'}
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
          {catalogue.status === 'loading' && (
            <View style={styles.loading}>
              <ActivityIndicator color={colors.green} />
              <Text style={styles.description}>Loading category…</Text>
            </View>
          )}
          {catalogue.status === 'error' && (
            <>
              <Text accessibilityRole="header" style={styles.title}>Could not load category</Text>
              <Text accessibilityRole="alert" style={styles.description}>{catalogue.message}</Text>
            </>
          )}
          {catalogue.status === 'not-found' && (
            <>
              <Text accessibilityRole="header" style={styles.title}>Category not found</Text>
              <Text style={styles.description}>Go back to Home to choose a category.</Text>
            </>
          )}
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
    columnGap: 11,
  },
  productCell: {
    flex: 1,
    minWidth: 0,
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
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
