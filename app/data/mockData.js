export const mockData = {
  expenses: [
    { id: 1, category: 'Food', amount: 45.50, date: '2024-01-15', type: 'expense', note: 'Lunch at restaurant' },
    { id: 2, category: 'Transport', amount: 25.00, date: '2024-01-15', type: 'expense', note: 'Bus tickets' },
    { id: 3, category: 'Shopping', amount: 89.99, date: '2024-01-14', type: 'expense', note: 'New clothes' },
    { id: 4, category: 'Entertainment', amount: 15.00, date: '2024-01-13', type: 'expense', note: 'Movie' },
  ],
  income: [
    { id: 5, category: 'Salary', amount: 2500.00, date: '2024-01-01', type: 'income', note: 'Monthly salary' },
    { id: 6, category: 'Freelance', amount: 500.00, date: '2024-01-10', type: 'income', note: 'Web design project' },
  ],
  budget: {
    monthly: 2000,
    categories: {
      Food: 400,
      Transport: 200,
      Shopping: 300,
      Entertainment: 100,
      Bills: 500,
      Others: 500,
    }
  }
};

export const categories = [
  { name: 'Food', color: '#FF6B6B', icon: '🍕' },
  { name: 'Transport', color: '#4ECDC4', icon: '🚗' },
  { name: 'Shopping', color: '#45B7D1', icon: '🛍️' },
  { name: 'Entertainment', color: '#96CEB4', icon: '🎬' },
  { name: 'Bills', color: '#FFEAA7', icon: '📄' },
  { name: 'Salary', color: '#DDA0DD', icon: '💰' },
  { name: 'Freelance', color: '#98D8C8', icon: '💼' },
  { name: 'Others', color: '#F7DC6F', icon: '📦' },
];