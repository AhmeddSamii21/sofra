export const SCHEDULED_ORDERS_STORAGE_KEY = 'طلبات_مجدولة';

export const TIME_SLOTS = ['12-2 ظهراً', '2-4 عصراً', '6-8 مساءً'];

export const MAX_SCHEDULED_DATE_OFFSET = 7;

export interface ScheduledOrderItem {
  dishName: string;
  quantity: number;
  price?: number;
}

export interface ScheduledOrder {
  id: string;
  dateValue: string;
  slot: string;
  items: ScheduledOrderItem[];
  total?: number;
}

export interface DateOption {
  value: string;
  label: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

const startOfDay = (date: Date): Date => new Date(date.getFullYear(), date.getMonth(), date.getDate());

const toISODate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const getOffsetDate = (offset: number): Date => startOfDay(new Date(Date.now() + offset * DAY_MS));

const formatDayLabel = (date: Date): string =>
  new Intl.DateTimeFormat('ar-EG-u-nu-latn', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);

export const getDateOptions = (): DateOption[] => {
  const options: DateOption[] = [
    { value: 'اليوم', label: 'اليوم' },
    { value: 'غداً', label: 'غداً' },
  ];
  for (let offset = 2; offset <= MAX_SCHEDULED_DATE_OFFSET; offset++) {
    const date = getOffsetDate(offset);
    options.push({ value: toISODate(date), label: formatDayLabel(date) });
  }
  return options;
};

export const parseDateValue = (value: string): Date | null => {
  if (value === 'اليوم') return getOffsetDate(0);
  if (value === 'غداً') return getOffsetDate(1);
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      return null;
    }
    const today = startOfDay(new Date());
    const diffDays = Math.round((startOfDay(date).getTime() - today.getTime()) / DAY_MS);
    if (diffDays < 0 || diffDays > MAX_SCHEDULED_DATE_OFFSET) {
      return null;
    }
    return date;
  }
  return null;
};

export const isValidDateValue = (value: string): boolean => parseDateValue(value) !== null;

export const getDateLabel = (value: string): string => {
  if (value === 'اليوم' || value === 'غداً') return value;
  if (!isValidDateValue(value)) return value;
  const date = parseDateValue(value);
  if (!date) return value;
  return formatDayLabel(date);
};

const isScheduledOrder = (value: unknown): value is ScheduledOrder => {
  if (typeof value !== 'object' || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.dateValue === 'string' &&
    isValidDateValue(candidate.dateValue) &&
    typeof candidate.slot === 'string' &&
    TIME_SLOTS.includes(candidate.slot) &&
    Array.isArray(candidate.items)
  );
};

export const loadScheduledOrders = (): ScheduledOrder[] => {
  try {
    const raw = localStorage.getItem(SCHEDULED_ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isScheduledOrder);
  } catch {
    return [];
  }
};

export const saveScheduledOrders = (orders: ScheduledOrder[]): void => {
  localStorage.setItem(SCHEDULED_ORDERS_STORAGE_KEY, JSON.stringify(orders));
};

export const addScheduledOrder = (order: ScheduledOrder): ScheduledOrder[] => {
  const orders = [order, ...loadScheduledOrders()];
  saveScheduledOrders(orders);
  return orders;
};

export const cancelScheduledOrder = (id: string): ScheduledOrder[] => {
  const orders = loadScheduledOrders().filter((order) => order.id !== id);
  saveScheduledOrders(orders);
  return orders;
};

export const getScheduledOrderTotal = (order: ScheduledOrder): number => {
  if (typeof order.total === 'number' && order.total > 0) return order.total;
  return order.items.reduce((sum, item) => sum + (item.price ?? 0) * item.quantity, 0);
};
