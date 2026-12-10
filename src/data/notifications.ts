import type { Notification } from '../types'

// لا نضيف إشعارات طلبات وهمية: إشعارات الطلبات تُبنى من الطلبات الحقيقية
// الموجودة في التخزين المحلي. هذه البذور إشعارات عامة فقط (عروض وشيفات).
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
    message: 'أمينة المشويات تقدم أفضل أطباق المشويات في القاهرة',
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
    message: 'محمد الشيف يقدم أفضل الأطباق المصرية التقليدية',
    type: 'شيفات',
    time: 'منذ أسبوع',
    read: true,
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()
  }
]

export const getNotifications = (): Notification[] => {
  try {
    const saved = localStorage.getItem('إشعاراتي')
    if (saved) {
      const parsed: unknown = JSON.parse(saved)
      if (Array.isArray(parsed)) {
        return parsed as Notification[]
      }
    }
  } catch {
    // تجاهل التخزين التالف
  }
  return seedNotifications
}

export const saveNotifications = (notifications: Notification[]): void => {
  localStorage.setItem('إشعاراتي', JSON.stringify(notifications))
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
