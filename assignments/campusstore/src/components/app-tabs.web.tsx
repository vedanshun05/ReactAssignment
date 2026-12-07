import { TabList, TabSlot, TabTrigger, Tabs } from 'expo-router/ui';
import { StyleSheet, Text } from 'react-native';

import { colors } from '@/constants/theme';

export default function AppTabs() {
  return (
    <Tabs style={styles.navigator}>
      <TabSlot style={styles.screen} />
      <TabList style={styles.bar}>
        <TabTrigger name="home" href="/" style={styles.tab}>
          <Text style={styles.label}>Home</Text>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" style={styles.tab}>
          <Text style={styles.label}>Explore</Text>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

const styles = StyleSheet.create({
  navigator: { flex: 1 },
  screen: { flex: 1 },
  bar: {
    justifyContent: 'center',
    backgroundColor: colors.surface,
    borderTopWidth: 1,
    borderColor: colors.line,
  },
  tab: {
    minHeight: 52,
    paddingHorizontal: 24,
    justifyContent: 'center',
  },
  label: { color: colors.green, fontWeight: '700' },
});
