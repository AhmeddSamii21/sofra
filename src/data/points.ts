export interface Order {
  id: string;
  date: string;
  total: number;
  points: number;
}

export interface PointsTransaction {
  id: string;
  orderNumber: string;
  date: string;
  points: number;
  type: 'earned' | 'spent';
}

export interface Reward {
  id: string;
  name: string;
  pointsRequired: number;
  description: string;
}

export const pointsRules = {
  conversionRate: 10, // 10 جنيه = 1 point
  pointsToValue: 10 // 10 points = 10 جنيه discount
};

export const demoTransactions: PointsTransaction[] = [
  {
    id: '1',
    orderNumber: '#ORD-2024-001',
    date: '2024-12-01',
    points: 24,
    type: 'earned'
  },
  {
    id: '2',
    orderNumber: '#ORD-2024-002',
    date: '2024-12-03',
    points: 15,
    type: 'earned'
  },
  {
    id: '3',
    orderNumber: '#ORD-2024-003',
    date: '2024-12-05',
    points: 8,
    type: 'earned'
  },
  {
    id: '4',
    orderNumber: '#ORD-2024-004',
    date: '2024-12-08',
    points: -50,
    type: 'spent'
  },
  {
    id: '5',
    orderNumber: '#ORD-2024-005',
    date: '2024-12-10',
    points: 30,
    type: 'earned'
  }
];

export const rewards: Reward[] = [
  {
    id: 'reward-1',
    name: 'خصم 20 جنيه',
    pointsRequired: 100,
    description: 'خصم 20 جنيه من قيمة طلبك القادم'
  },
  {
    id: 'reward-2',
    name: 'خصم 50 جنيه',
    pointsRequired: 200,
    description: 'خصم 50 جنيه من قيمة طلبك القادم'
  },
  {
    id: 'reward-3',
    name: 'توصيل مجاني لمدة شهر',
    pointsRequired: 500,
    description: 'توصيل مجاني على جميع الطلبات لمدة شهر كامل'
  }
];