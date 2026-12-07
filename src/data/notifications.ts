import type { Notification } from '../types'

export const seedNotifications: Notification[] = [
  {
    id: '1',
    title: 'طلبك قيد التحضير',
    message: 'الشيف يجهز طلبك الآن، وسيصلك خلال 25 دقيقة',
    type: 'orders',
    time: 'منذ 10 دقائق',
    read: false,
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString()
  },
  {
    id: '2',
    title: 'تم توصيل طلبك',
    message: 'آمل أن تستمتع بالوجبة! يمكنك تقييمها الآن',
    type: 'orders',
    time: 'منذ ساعة',
    read: false,
    createdAt: new Date(Date.now() - 60 * 60 * 1000).toISOString()
  },
  {
    id: '3',
    title: 'خصم 10% على أول طلب',
    message: 'استخدم الكود SOFRA10 عند الدفع لتوفير 10%',
    type: 'offers',
    time: 'منذ ساعتين',
    read: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '4',
    title: 'شيف جديد بالقرب منك',
    message: 'أمينة تقدم أفضل أطباق المشويات في القاهرة',
    type: 'chefs',
    time: 'منذ 3 ساعات',
    read: false,
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '5',
    title: 'تذكير بالاشتراك',
    message: 'اشتراكك الأسبوعي سينتهي بعد 5 أيام',
    type: 'offers',
    time: 'أمس',
    read: true,
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '6',
    title: 'تحديث حالة طلبك',
    message: 'تم تأكيد طلبك وسيبدأ الشيف في تحضيره قريباً',
    type: 'orders',
    time: 'منذ يومين',
    read: true,
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '7',
    title: 'طلب مراجعة',
    message: 'كيف كانت تجربتك مع الشيف أحمد؟',
    type: 'orders',
    time: 'منذ 3 أيام',
    read: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString()
  },
  {
    id: '8',
    title: 'شيف مميز بالقرب منك',
    message: 'محمد يقدم أفضل الأطباق المصرية التقليدية',
    type: 'chefs',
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
    // ignore corrupted storage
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
