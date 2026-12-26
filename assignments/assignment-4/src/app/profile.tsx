import { Stack } from 'expo-router';
import { Text, View } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={{ padding: 20 }}>
      <Stack.Screen options={{ title: 'Profile' }} />
      <Text>CampusStore account</Text>
    </View>
  );
}
