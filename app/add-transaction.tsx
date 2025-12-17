import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';
import { Colors } from '../constants/Colors';
import { useTransactions } from '../context/TransactionContext';
import { globalStyles } from './styles/global.css';

const CATEGORIES = [
  { label: 'Food 🍔', value: 'Food' },
  { label: 'Transport 🚗', value: 'Transport' },
  { label: 'Shopping 🛍️', value: 'Shopping' },
  { label: 'Entertainment 🎬', value: 'Entertainment' },
  { label: 'Health 🏥', value: 'Health' },
  { label: 'Bills 💡', value: 'Bills' },
  { label: 'Salary 💰', value: 'Salary' },
  { label: 'Freelance 💻', value: 'Freelance' },
  { label: 'Other 📦', value: 'Other' },
];

export default function AddTransaction() {
  const router = useRouter();
  const { addTransaction } = useTransactions();

  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [category, setCategory] = useState('');
  const [type, setType] = useState<'expense' | 'income'>('expense');

  const handleSave = async () => {
    if (!amount || !category) {
      Alert.alert('Missing Fields', 'Please enter an amount and select a category.');
      return;
    }

    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      Alert.alert('Invalid Amount', 'Please enter a valid positive number.');
      return;
    }

    await addTransaction({
      amount: numAmount,
      category,
      note,
      type,
    });

    router.back();
  };

  return (
    <View style={globalStyles.container}>
      <LinearGradient
        colors={Colors.gradients.surface}
        style={styles.header}
      >
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={globalStyles.headerTitle}>Add Transaction</Text>
      </LinearGradient>

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={{ padding: 20 }}>

          {/* Type Toggle */}
          <View style={styles.typeContainer}>
            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'expense' && styles.activeTypeExpense
              ]}
              onPress={() => setType('expense')}
            >
              <Text style={[
                styles.typeText,
                type === 'expense' && styles.activeTypeText
              ]}>Expense</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.typeButton,
                type === 'income' && styles.activeTypeIncome
              ]}
              onPress={() => setType('income')}
            >
              <Text style={[
                styles.typeText,
                type === 'income' && styles.activeTypeText
              ]}>Income</Text>
            </TouchableOpacity>
          </View>

          {/* Amount Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Amount ($)</Text>
            <TextInput
              style={[globalStyles.input, styles.amountInput]}
              value={amount}
              onChangeText={setAmount}
              placeholder="0.00"
              placeholderTextColor={Colors.textTertiary}
              keyboardType="numeric"
              autoFocus
            />
          </View>

          {/* Category Selection */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Category</Text>
            <View style={styles.categoriesGrid}>
              {CATEGORIES.map((cat) => (
                <TouchableOpacity
                  key={cat.value}
                  style={[
                    styles.categoryChip,
                    category === cat.value && { backgroundColor: Colors.primary, borderColor: Colors.primary }
                  ]}
                  onPress={() => setCategory(cat.value)}
                >
                  <Text style={[
                    styles.categoryText,
                    category === cat.value && { color: Colors.white }
                  ]}>{cat.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Note Input */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Note (Optional)</Text>
            <TextInput
              style={globalStyles.input}
              value={note}
              onChangeText={setNote}
              placeholder="What was this for?"
              placeholderTextColor={Colors.textTertiary}
            />
          </View>

          {/* Save Button */}
          <TouchableOpacity
            style={[
              globalStyles.button,
              { marginTop: 20, backgroundColor: type === 'income' ? Colors.success : Colors.primary }
            ]}
            onPress={handleSave}
          >
            <Text style={globalStyles.buttonText}>Save Transaction</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  backButton: {
    marginBottom: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  inputGroup: {
    marginBottom: 24,
  },
  label: {
    color: Colors.textSecondary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginLeft: 4,
  },
  amountInput: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    color: Colors.textPrimary,
    paddingVertical: 20,
  },
  categoriesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  categoryChip: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.surfaceLight,
  },
  categoryText: {
    color: Colors.textSecondary,
    fontSize: 14,
  },
  typeContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 4,
    marginBottom: 24,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 12,
  },
  activeTypeExpense: {
    backgroundColor: Colors.error, // Red for expense
  },
  activeTypeIncome: {
    backgroundColor: Colors.success, // Green for income
  },
  typeText: {
    color: Colors.textSecondary,
    fontWeight: '600',
    fontSize: 16,
  },
  activeTypeText: {
    color: Colors.white,
    fontWeight: 'bold',
  },
});