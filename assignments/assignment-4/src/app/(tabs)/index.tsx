import FloatingCartBar from '@/components/FloatingCartBar';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { colors } from '@/constants/theme';
import type { Category, CategoryRow } from '@/types/category';
import { getSupabase } from '../../../utils/supabase';

const brandMark = require('../../../assets/brand/campusstore-mark.png');

type CatalogueState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; categories: Category[] };

export default function HomeScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [catalogue, setCatalogue] = useState<CatalogueState>({ status: 'loading' });
  const [loadAttempt, setLoadAttempt] = useState(0);
  const trimmedSearch = searchQuery.trim();

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      try {
        const { data, error } = await getSupabase()
          .from('category')
          .select('id,name,image')
          .order('id')
          .overrideTypes<CategoryRow[], { merge: false }>();

        if (error) throw new Error(error.message);
        if (active) {
          setCatalogue({
            status: 'ready',
            categories: data.map((row) => ({ ...row, id: String(row.id) })),
          });
        }
      } catch (error) {
        if (active) {
          setCatalogue({
            status: 'error',
            message: error instanceof Error ? error.message : 'Please try opening Home again.',
          });
        }
      }
    }

    void loadCategories();
    return () => { active = false; };
  }, [loadAttempt]);

  function openCategory(category: Category) {
    router.push({ pathname: '/category/[id]', params: { id: category.id } });
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.brandRow}>
          <View style={styles.brandMark}>
            <Image accessible={false} source={brandMark} resizeMode="contain" style={styles.brandIcon} />
          </View>
          <View style={styles.brandCopy}>
            <Text accessibilityRole="header" style={styles.brand}>CampusStore</Text>
            <Text style={styles.location}>North Campus · Student Centre</Text>
          </View>
          <Pressable accessibilityRole="button" accessibilityLabel="Account" style={styles.account}
            onPress={() => router.push('/profile')}>
            <View style={styles.head} />
            <View style={styles.shoulders} />
          </Pressable>
        </View>

        <View style={styles.hero}>
          <Image accessible={false} source={brandMark} resizeMode="contain" style={styles.heroMark} />
          <Text
            accessibilityRole="header"
            accessibilityLabel="Between classes, find what you need."
            style={styles.tagline}>
            Between classes,{'\n'}
            <Text style={styles.taglineEmphasis}>{'find what you\u00A0need.'}</Text>
          </Text>
        </View>

        <View style={styles.searchRow}>
          <TextInput
            accessibilityLabel="Search campus essentials"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCapitalize="none"
            placeholder="Search campus essentials"
            placeholderTextColor={colors.muted}
            returnKeyType="search"
            style={styles.search}
          />
          {searchQuery.length > 0 && (
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}>
              <Text style={styles.clearLabel}>Clear</Text>
            </Pressable>
          )}
        </View>
        {trimmedSearch.length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {trimmedSearch}</Text>
        )}

        <View style={styles.categories}>
          <Text accessibilityRole="header" style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.intro}>
            Browse lecture supplies, quick snacks, study gear, and refill essentials.
          </Text>
          {catalogue.status === 'loading' && (
            <View style={styles.loading}>
              <ActivityIndicator color={colors.green} />
              <Text style={styles.intro}>Loading categories…</Text>
            </View>
          )}
          {catalogue.status === 'error' && (
            <View>
              <Text accessibilityRole="alert" style={styles.intro}>
                Could not load categories. {catalogue.message}
              </Text>
              <Pressable accessibilityRole="button" style={styles.clearButton}
                onPress={() => {
                  setCatalogue({ status: 'loading' });
                  setLoadAttempt(value => value + 1);
                }}>
                <Text style={styles.clearLabel}>Retry</Text>
              </Pressable>
            </View>
          )}
          {catalogue.status === 'ready' && (
            catalogue.categories.length === 0 ? (
              <Text style={styles.intro}>No categories yet. Check back for campus essentials.</Text>
            ) : (
              <View style={styles.categoryGrid}>
                {catalogue.categories.map((category) => (
                  <CategoryCard key={category.id} category={category} onPress={openCategory} />
                ))}
              </View>
            )
          )}
        </View>
      </ScrollView>
      <FloatingCartBar />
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
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
    gap: 18,
  },
  account: {
    width: 46, height: 46, borderRadius: 23, backgroundColor: colors.mint,
    alignItems: 'center', justifyContent: 'center', gap: 2,
  },
  head: { width: 10, height: 10, borderRadius: 5, borderWidth: 2, borderColor: colors.green },
  shoulders: {
    width: 21, height: 10, borderTopLeftRadius: 12, borderTopRightRadius: 12,
    borderWidth: 2, borderColor: colors.green,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  brandMark: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 52,
    height: 52,
    borderRadius: 15,
    backgroundColor: colors.green,
  },
  brandIcon: {
    width: 38,
    height: 38,
  },
  brandCopy: {
    flex: 1,
  },
  brand: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.6,
  },
  location: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
  hero: {
    backgroundColor: colors.green,
    borderRadius: 24,
    paddingHorizontal: 22,
    paddingVertical: 24,
    overflow: 'hidden',
    minHeight: 154,
    justifyContent: 'center',
  },
  heroMark: {
    position: 'absolute',
    right: -33,
    bottom: -47,
    width: 176,
    height: 176,
    opacity: 0.16,
  },
  tagline: {
    color: colors.background,
    fontSize: 29,
    lineHeight: 39,
    fontWeight: '600',
    letterSpacing: -0.5,
  },
  taglineEmphasis: {
    color: colors.mintAccent,
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -0.9,
  },
  searchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderColor: colors.line,
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 14,
  },
  search: {
    flex: 1,
    minHeight: 50,
    color: colors.ink,
    fontSize: 16,
    paddingVertical: 10,
  },
  clearButton: {
    minHeight: 44,
    paddingHorizontal: 6,
    justifyContent: 'center',
  },
  clearLabel: {
    color: colors.green,
    fontSize: 14,
    fontWeight: '700',
  },
  searchPreview: {
    color: colors.muted,
    fontSize: 14,
    marginTop: -8,
  },
  categories: {
    gap: 6,
  },
  loading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 10,
    marginTop: 6,
  },
  sectionTitle: {
    color: colors.ink,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  intro: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 21,
  },
});
