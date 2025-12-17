import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { globalStyles, colors } from '../app/styles/global.css';

interface Budget {
  monthly: number;
  categories: {
    [key: string]: number;
  };
}

interface Expense {
  id: number;
  category: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
  note: string;
}

interface BudgetCardProps {
  budget: Budget;
  expenses: Expense[];
}

const BudgetCard: React.FC<BudgetCardProps> = ({ budget, expenses }) => {
  const calculateCategorySpent = (category: string) => {
    return expenses
      .filter(exp => exp.category === category)
      .reduce((sum, item) => sum + item.amount, 0);
  };

  const totalSpent = Object.keys(budget.categories).reduce((sum, category) => {
    return sum + calculateCategorySpent(category);
  }, 0);

  const budgetPercentage = (totalSpent / budget.monthly) * 100;

  return (
    <TouchableOpacity 
      style={globalStyles.card}
    >
      <View style={[globalStyles.row, globalStyles.mb20]}>
        <Text style={globalStyles.cardTitle}>Monthly Budget</Text>
        <Text style={{ color: colors.primary, fontWeight: '600' }}>${budget.monthly}</Text>
      </View>

      {/* Budget Progress Bar */}
      <View style={{ marginBottom: 20 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 5 }}>
          <Text style={globalStyles.label}>Spent: ${totalSpent.toFixed(2)}</Text>
          <Text style={globalStyles.label}>{budgetPercentage.toFixed(1)}%</Text>
        </View>
        <View 
          style={{ 
            height: 10, 
            backgroundColor: colors.light, 
            borderRadius: 5,
            overflow: 'hidden'
          }}
        >
          <View 
            style={{ 
              height: '100%', 
              backgroundColor: budgetPercentage > 80 ? colors.danger : budgetPercentage > 60 ? colors.warning : colors.success,
              width: `${Math.min(budgetPercentage, 100)}%`,
              borderRadius: 5,
            }} 
          />
        </View>
      </View>

      {/* Category Budgets */}
      {Object.entries(budget.categories).slice(0, 3).map(([category, amount]) => {
        const spent = calculateCategorySpent(category);
        const percentage = (spent / amount) * 100;
        
        return (
          <View key={category} style={{ marginBottom: 15 }}>
            <View style={[globalStyles.row, { marginBottom: 5 }]}>
              <Text style={{ fontSize: 14, color: colors.dark, flex: 1 }}>{category}</Text>
              <Text style={{ fontSize: 14, color: colors.dark, fontWeight: '600' }}>
                ${spent.toFixed(2)} / ${amount}
              </Text>
            </View>
            <View 
              style={{ 
                height: 6, 
                backgroundColor: colors.light, 
                borderRadius: 3,
                overflow: 'hidden'
              }}
            >
              <View 
                style={{ 
                  height: '100%', 
                  backgroundColor: percentage > 80 ? colors.danger : percentage > 60 ? colors.warning : colors.success,
                  width: `${Math.min(percentage, 100)}%`,
                  borderRadius: 3,
                }} 
              />
            </View>
          </View>
        );
      })}

      <Link href="/budget" asChild>
        <TouchableOpacity style={{ marginTop: 10 }}>
          <Text style={{ color: colors.primary, textAlign: 'center', fontWeight: '600' }}>
            View All Categories
          </Text>
        </TouchableOpacity>
      </Link>
    </TouchableOpacity>
  );
};

export default BudgetCard;