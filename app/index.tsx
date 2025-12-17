import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
import React from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { Colors } from '../constants/Colors';
import { Transaction, useTransactions } from '../context/TransactionContext';
import { globalStyles } from './styles/global.css';

// Expense Card Component
const ExpenseCard: React.FC<{ transaction: Transaction; onDelete: (id: string) => void }> = ({ transaction, onDelete }) => {
  const categoryColors: Record<string, string> = {
    'Food': '#F87171', // Red 400
    'Transport': '#60A5FA', // Blue 400
    'Shopping': '#F472B6', // Pink 400
    'Entertainment': '#A78BFA', // Purple 400
    'Health': '#34D399', // Emerald 400
    'Bills': '#FBBF24', // Amber 400
    'Salary': '#A3E635', // Lime 400
    'Freelance': '#2DD4BF', // Teal 400
    'Other': '#94A3B8', // Slate 400
  };

  const isIncome = transaction.type === 'income';

  return (
    <View style={globalStyles.card}>
      <View style={globalStyles.row}>
        {/* Icon & Category */}
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <View
            style={{
              width: 48,
              height: 48,
              borderRadius: 24,
              backgroundColor: `${categoryColors[transaction.category] || Colors.primary}20`, // 20% opacity
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 16,
              borderWidth: 1,
              borderColor: `${categoryColors[transaction.category] || Colors.primary}50`
            }}
          >
            <Text style={{ fontSize: 20 }}>
              {['Food', 'Burgers'].some(s => transaction.category.includes(s)) ? '🍔' :
                transaction.category === 'Transport' ? '🚗' :
                  transaction.category === 'Salary' ? '💰' :
                    '📦'}
            </Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: Colors.textPrimary }}>
              {transaction.category}
            </Text>
            {transaction.note ? (
              <Text style={{ fontSize: 13, color: Colors.textSecondary, marginTop: 2 }}>
                {transaction.note}
              </Text>
            ) : null}
            <Text style={{ fontSize: 12, color: Colors.textTertiary, marginTop: 4 }}>
              {new Date(transaction.date).toLocaleDateString()}
            </Text>
          </View>
        </View>

        {/* Amount & Actions */}
        <View style={{ alignItems: 'flex-end' }}>
          <Text
            style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: isIncome ? Colors.success : Colors.textPrimary
            }}
          >
            {isIncome ? '+' : '-'}${transaction.amount.toFixed(2)}
          </Text>

          <TouchableOpacity
            onPress={() => onDelete(transaction.id)}
            style={{ marginTop: 8, padding: 4 }}
          >
            <Ionicons name="trash-outline" size={18} color={Colors.textTertiary} />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

export default function Dashboard() {
  const {
    transactions,
    balance,
    totalIncome,
    totalExpenses,
    deleteTransaction,
    loading
  } = useTransactions();

  if (loading) {
    return (
      <View style={[globalStyles.container, { justifyContent: 'center', alignItems: 'center' }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={globalStyles.container}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.background} />

      {/* Header Area */}
      <LinearGradient
        colors={Colors.gradients.surface}
        style={globalStyles.header}
      >
        <Text style={globalStyles.headerSubtitle}>Total Balance</Text>
        <Text style={globalStyles.headerTitle}>${balance.toFixed(2)}</Text>

        {/* Stats Cards */}
        <View style={{ flexDirection: 'row', marginTop: 24, gap: 12 }}>
          <View style={[styles.statCard, { backgroundColor: `${Colors.success}15`, borderColor: `${Colors.success}30` }]}>
            <View style={[styles.iconCircle, { backgroundColor: `${Colors.success}20` }]}>
              <Ionicons name="arrow-down" size={16} color={Colors.success} />
            </View>
            <View>
              <Text style={styles.statLabel}>Income</Text>
              <Text style={[styles.statAmount, { color: Colors.success }]}>+${totalIncome.toFixed(2)}</Text>
            </View>
          </View>

          <View style={[styles.statCard, { backgroundColor: `${Colors.error}15`, borderColor: `${Colors.error}30` }]}>
            <View style={[styles.iconCircle, { backgroundColor: `${Colors.error}20` }]}>
              <Ionicons name="arrow-up" size={16} color={Colors.error} />
            </View>
            <View>
              <Text style={styles.statLabel}>Expenses</Text>
              <Text style={styles.statAmount}>-${totalExpenses.toFixed(2)}</Text>
            </View>
          </View>
        </View>
      </LinearGradient>

      {/* Main Content */}
      <View style={styles.contentContainer}>
        <View style={[globalStyles.row, { paddingHorizontal: 20, marginBottom: 10 }]}>
          <Text style={globalStyles.title}>Recent Transactions</Text>
          <TouchableOpacity>
            <Text style={{ color: Colors.primary, fontWeight: '600' }}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          contentContainerStyle={{ paddingBottom: 100 }}
          refreshControl={<RefreshControl refreshing={false} tintColor={Colors.primary} />}
        >
          {transactions.slice(0, 10).map((t) => (
            <ExpenseCard key={t.id} transaction={t} onDelete={deleteTransaction} />
          ))}

          {transactions.length === 0 && (
            <View style={{ alignItems: 'center', marginTop: 40, opacity: 0.5 }}>
              <Ionicons name="wallet-outline" size={64} color={Colors.textTertiary} />
              <Text style={{ color: Colors.textSecondary, marginTop: 10 }}>No transactions yet</Text>
              <Text style={{ color: Colors.textTertiary, fontSize: 13 }}>Tap the + button to add one</Text>
            </View>
          )}
        </ScrollView>
      </View>

      {/* Floating Action Button */}
      <Link href="/add-transaction" asChild>
        <TouchableOpacity style={globalStyles.fab}>
          <Ionicons name="add" size={32} color={Colors.white} />
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    flex: 1,
    paddingTop: 20,
  },
  statCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    gap: 12,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  statAmount: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.textPrimary,
  }
});