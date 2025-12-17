import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { globalStyles, colors } from '../app/styles/global.css';
import { categories } from '../app/data/mockData';

interface Transaction {
  id: number;
  category: string;
  amount: number;
  date: string;
  type: 'income' | 'expense';
  note: string;
}

interface ExpenseCardProps {
  transaction: Transaction;
}

const ExpenseCard: React.FC<ExpenseCardProps> = ({ transaction }) => {
  const category = categories.find(cat => cat.name === transaction.category);
  
  return (
    <TouchableOpacity style={[globalStyles.neumorphism, { marginVertical: 5, padding: 15 }]}>
      <View style={globalStyles.row}>
        <View style={{ flexDirection: 'row', alignItems: 'center', flex: 1 }}>
          <View 
            style={{ 
              width: 40, 
              height: 40, 
              borderRadius: 20, 
              backgroundColor: category?.color || colors.primary,
              justifyContent: 'center',
              alignItems: 'center',
              marginRight: 15,
            }}
          >
            <Text style={{ fontSize: 16 }}>{category?.icon || '📦'}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontSize: 16, fontWeight: '600', color: colors.dark }}>
              {transaction.category}
            </Text>
            <Text style={{ fontSize: 12, color: colors.dark, opacity: 0.6 }}>
              {transaction.note}
            </Text>
          </View>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text 
            style={{ 
              fontSize: 16, 
              fontWeight: 'bold',
              color: transaction.type === 'income' ? colors.success : colors.danger 
            }}
          >
            {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
          </Text>
          <Text style={{ fontSize: 12, color: colors.dark, opacity: 0.6 }}>
            {transaction.date}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ExpenseCard;