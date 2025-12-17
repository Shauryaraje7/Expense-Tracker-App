import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Colors } from '../constants/Colors';
import { TransactionProvider } from '../context/TransactionContext';

export default function RootLayout() {
  return (
    <TransactionProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: Colors.background }
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Screen name="add-transaction" />
        <Stack.Screen name="charts" />
        <Stack.Screen name="budget" />
      </Stack>
    </TransactionProvider>
  );
}