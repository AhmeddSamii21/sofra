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
  type: 'اكسبت' | 'أنفقت';
}

export interface Reward {
  id: string;
  name: string;
  pointsRequired: number;
  discountValue: number;
  description: string;
}

export const pointsRules = {
  conversionRate: 10, // كل 10 جنيه إنفاق = 1 نقطة
  pointsToValue: 25 // 25 نقطة تكفي لأصغر جائزة (خصم 10 جنيه)
};

export const demoTransactions: PointsTransaction[] = [
  {
    id: '1',
    orderNumber: 'SF-1001',
    date: '2026-12-01',
    points: 24,
    type: 'اكسبت'
  },
  {
    id: '2',
    orderNumber: 'SF-1002',
    date: '2026-12-03',
    points: 15,
    type: 'اكسبت'
  },
  {
    id: '3',
    orderNumber: 'SF-1003',
    date: '2026-12-05',
    points: 8,
    type: 'اكسبت'
  },
  {
    id: '4',
    orderNumber: 'استبدال - خصم 10 جنيه',
    date: '2026-12-06',
    points: -50,
    type: 'أنفقت'
  },
  {
    id: '5',
    orderNumber: 'SF-1004',
    date: '2026-12-07',
    points: 30,
    type: 'اكسبت'
  }
];

export const rewards: Reward[] = [
  {
    id: 'reward-1',
    name: 'خصم 10 جنيه',
    pointsRequired: 25,
    discountValue: 10,
    description: 'خصم 10 جنيه من قيمة طلبك القادم مقابل 25 نقطة'
  },
  {
    id: 'reward-2',
    name: 'خصم 20 جنيه',
    pointsRequired: 100,
    discountValue: 20,
    description: 'خصم 20 جنيه من قيمة طلبك القادم مقابل 100 نقطة'
  },
  {
    id: 'reward-3',
    name: 'خصم 30 جنيه',
    pointsRequired: 150,
    discountValue: 30,
    description: 'خصم 30 جنيه من قيمة طلبك القادم مقابل 150 نقطة'
  }
];

// أكبر خصم فعلي يمكن شراؤه بالرصيد الحالي، اعتماداً على الجوائز المتاحة.
// مثال: 25 نقطة تكفي لجائزة الـ 25 نقطة (خصم 10 جنيه) وليس 20 جنيه.
export const getRedeemableDiscount = (points: number): number => {
  const validPoints = Math.max(0, Math.floor(Number.isFinite(points) ? points : 0))
  const affordable = rewards
    .filter((reward) => reward.pointsRequired <= validPoints)
    .sort((a, b) => b.discountValue - a.discountValue)[0]
  return affordable ? affordable.discountValue : 0
}
