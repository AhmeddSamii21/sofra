export interface Package {
  id: string;
  name: string;
  people: number;
  price: number;
  dishes: string[];
  chef: string;
}

export const packagesData: Package[] = [
  {
    id: 'small-gathering',
    name: 'عزومة صغيرة',
    people: 4,
    price: 600,
    dishes: ['4 أطباق رئيسية', 'أرز', 'سلطة'],
    chef: 'أمينة المشويات'
  },
  {
    id: 'family-gathering',
    name: 'عزومة عائلية',
    people: 10,
    price: 1400,
    dishes: ['6 أطباق رئيسية', 'أرز', 'محاشي', 'سلطة', 'حلويات'],
    chef: 'أحمد الطباخ'
  },
  {
    id: 'ramadan-gathering',
    name: 'عزومة رمضان',
    people: 12,
    price: 1800,
    dishes: ['إفطار كامل: شوربة', 'طبق رئيسي', 'محاشي', 'حلويات رمضان', 'عصير'],
    chef: 'أمينة المشويات'
  },
  {
    id: 'banquet',
    name: 'بوفيه مناسبة',
    people: 20,
    price: 3000,
    dishes: ['بوفيه مفتوح: 8 أطباق', 'أرز', 'سلطات', 'حلويات'],
    chef: 'أحمد الطباخ'
  }
];
