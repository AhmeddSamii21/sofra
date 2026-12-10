import type { Notification } from '../types'
import { chefs } from './chefs'

// لا نضيف إشعارات طلبات وهمية: إشعارات الطلبات تُبنى من الطلبات الحقيقية
// الموجودة في التخزين المحلي. هذه البذور إشعارات عامة فقط (عروض وشيفات).
// أسماء الشيفات تُقرأ من بيانات الشيفات الحقيقية حتى لا تختلف أبداً.
export const STORAGE_KEY = 'إشعاراتي_v2'

export const seedNotifications: Notification[] = [
  {
    id: '1',
    title: 'خصم 10% على أول طلب',
    message: 'استخدم الكود SOFRA10 عند الدفع لتوفير 10% من قيمة طلبك',
    type: 'عروض',
    time: 'منذ ساعتين',
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    title: 'شيف جديد بالقرب منك',
    message: `${chefs[0].name} تقدم أفضل أطباق المشويات في ${chefs[0].area}`,
    type: 'شيفات',
    time: 'منذ 3 ساعات',
    read: false,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    title: 'اجمع نقاطك واستبدلها',
    message: 'اكسب نقطة واحدة لكل 10 جنيه واستبدلها بخصومات على طلباتك القادمة',
    type: 'عروض',
    time: 'أمس',
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    title: 'شيف مميز بالقرب منك',
    message: `${chefs[3].name} يقدم أفضل الأطباق المصرية التقليدية في ${chefs[3].area}`,
    type: 'شيفات',
    time: 'منذ أسبوع',
    read: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  }
]

// إزالة أي إشعار طلبات محفوظ قديم وإزالة التكرار بالمعرّف
const sanitize = (notifications: Notification[]): Notification[] =>
  notifications.filter(
    (notification, index, list) =>
      notification.type !== 'طلبات' &&
      list.findIndex((item) => item.id === notification.id) === index
  )

export const getNotifications = (): Notification[] => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        return sanitize(parsed as Notification[])
      }
    }
  } catch {
    // تجاهل التخزين التالف
  }
  return sanitize(seedNotifications)
}

export const saveNotifications = (notifications: Notification[]): void => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sanitize(notifications)))
}

export const markNotificationAsRead = (id: string): void => {
  const notifications = getNotifications()
  const notification = notifications.find(n => n.id === id)
  if (notification) {
    notification.read = true
    saveNotifications(notifications)
  }
}

export const markAllNotificationsAsRead = (): void => {
  const notifications = getNotifications()
  notifications.forEach(notification => {
    notification.read = true
  })
  saveNotifications(notifications)
}

export const deleteNotification = (id: string): void => {
  const notifications = getNotifications()
  const updatedNotifications = notifications.filter(n => n.id !== id)
  saveNotifications(updatedNotifications)
}
