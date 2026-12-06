export type OrderStatus = 'Paid' | 'Pending' | 'Failed' | 'Refunded'

export interface Order {
  id: string
  customer: string
  product: string
  amount: number
  status: OrderStatus
  date: string
  /** Why a pending or failed order is waiting on the team. */
  issue?: string
}

/** The sample data's "today": ages in the action queue are counted from this date. */
export const today = '2026-11-29'

export type UserRole = 'Admin' | 'Editor' | 'Viewer'

export interface AdminUser {
  id: string
  name: string
  email: string
  role: UserRole
  active: boolean
  joined: string
}

export type ViewId = 'dashboard' | 'users'

export interface NotificationItem {
  id: string
  title: string
  text: string
  time: string
}

export interface ActivityItem {
  id: string
  title: string
  text: string
  datetime: string
  variant: 'default' | 'success' | 'warning' | 'destructive'
}

export const orders: Order[] = [
  { id: 'ORD-4821', customer: 'Marlowe Studio', product: 'Team plan, annual', amount: 1188, status: 'Paid', date: '2026-11-28' },
  { id: 'ORD-4820', customer: 'Northwind Labs', product: 'Starter plan', amount: 29, status: 'Pending', date: '2026-11-28', issue: 'Waiting for a bank transfer' },
  { id: 'ORD-4819', customer: 'Juniper & Co', product: 'Extra seats x5', amount: 125, status: 'Paid', date: '2026-11-27' },
  { id: 'ORD-4818', customer: 'Lumen Works', product: 'Team plan, monthly', amount: 119, status: 'Refunded', date: '2026-11-27' },
  { id: 'ORD-4817', customer: 'Kestrel Systems', product: 'Enterprise plan', amount: 4200, status: 'Paid', date: '2026-11-26' },
  { id: 'ORD-4816', customer: 'Harbor Point', product: 'Starter plan', amount: 29, status: 'Paid', date: '2026-11-26' },
  { id: 'ORD-4815', customer: 'Quill Analytics', product: 'Data add-on', amount: 75, status: 'Failed', date: '2026-11-25', issue: 'Card declined twice' },
  { id: 'ORD-4814', customer: 'Fernhill School', product: 'Education plan', amount: 240, status: 'Paid', date: '2026-11-25' },
  { id: 'ORD-4813', customer: 'Atlas Freight', product: 'Team plan, annual', amount: 1188, status: 'Paid', date: '2026-11-24' },
  { id: 'ORD-4812', customer: 'Blue Heron Cafe', product: 'Starter plan', amount: 29, status: 'Refunded', date: '2026-11-24' },
  { id: 'ORD-4811', customer: 'Oakline Dental', product: 'Team plan, monthly', amount: 119, status: 'Pending', date: '2026-11-23', issue: 'Invoice not paid' },
  { id: 'ORD-4810', customer: 'Sable Studio', product: 'Extra seats x10', amount: 250, status: 'Paid', date: '2026-11-23' },
  { id: 'ORD-4809', customer: 'Wren Logistics', product: 'Enterprise plan', amount: 4200, status: 'Failed', date: '2026-11-22', issue: 'Card expired' },
  { id: 'ORD-4808', customer: 'Ivory Tower Press', product: 'Starter plan', amount: 29, status: 'Paid', date: '2026-11-22' },
]

export const users: AdminUser[] = [
  { id: 'u1', name: 'Ada Whitfield', email: 'ada@example.com', role: 'Admin', active: true, joined: '2025-02-11' },
  { id: 'u2', name: 'Bruno Castell', email: 'bruno@example.com', role: 'Editor', active: true, joined: '2025-03-02' },
  { id: 'u3', name: 'Chiara Moretti', email: 'chiara@example.com', role: 'Editor', active: true, joined: '2025-04-19' },
  { id: 'u4', name: 'Dmitri Volkov', email: 'dmitri@example.com', role: 'Viewer', active: false, joined: '2025-06-07' },
  { id: 'u5', name: 'Esme Larkin', email: 'esme@example.com', role: 'Viewer', active: true, joined: '2025-07-23' },
  { id: 'u6', name: 'Farid Haddad', email: 'farid@example.com', role: 'Admin', active: true, joined: '2025-08-30' },
  { id: 'u7', name: 'Greta Lindqvist', email: 'greta@example.com', role: 'Editor', active: false, joined: '2025-09-14' },
  { id: 'u8', name: 'Hugo Barros', email: 'hugo@example.com', role: 'Viewer', active: true, joined: '2025-10-05' },
]

/** Monthly totals, June to November 2026. The stat cards compare the last two months. */
export const revenue = [
  { month: 'Jun', revenue: 18200, refunds: 900, orders: 702 },
  { month: 'Jul', revenue: 21400, refunds: 1100, orders: 815 },
  { month: 'Aug', revenue: 20100, refunds: 700, orders: 774 },
  { month: 'Sep', revenue: 25800, refunds: 1300, orders: 968 },
  { month: 'Oct', revenue: 29300, refunds: 1000, orders: 1171 },
  { month: 'Nov', revenue: 33700, refunds: 1200, orders: 1267 },
]

export const channels = [
  { channel: 'Direct', orders: 412 },
  { channel: 'Search', orders: 358 },
  { channel: 'Referral', orders: 214 },
  { channel: 'Email', orders: 187 },
  { channel: 'Social', orders: 96 },
]

export const activity: ActivityItem[] = [
  { id: 'a1', title: 'Order ORD-4821 paid', text: 'Marlowe Studio upgraded to the annual Team plan.', datetime: '2026-11-28T09:12', variant: 'success' },
  { id: 'a2', title: 'Payment failed', text: 'Card declined for Quill Analytics, retry scheduled.', datetime: '2026-11-28T08:40', variant: 'destructive' },
  { id: 'a3', title: 'New user invited', text: 'Hugo Barros joined as a viewer.', datetime: '2026-11-27T16:05', variant: 'default' },
  { id: 'a4', title: 'Refund issued', text: 'Lumen Works refunded 119 USD for ORD-4818.', datetime: '2026-11-27T11:30', variant: 'warning' },
  { id: 'a5', title: 'Webhook recovered', text: 'Delivery to the billing endpoint is healthy again.', datetime: '2026-11-26T22:18', variant: 'success' },
]

export const notifications: NotificationItem[] = [
  { id: 'n1', title: 'Payout sent', text: '12,480 USD is on its way to your bank.', time: '12 min ago' },
  { id: 'n2', title: 'Payment failed', text: 'Quill Analytics needs a new card.', time: '1 hour ago' },
  { id: 'n3', title: 'New sign-up', text: 'Ten new accounts joined today.', time: '3 hours ago' },
]
