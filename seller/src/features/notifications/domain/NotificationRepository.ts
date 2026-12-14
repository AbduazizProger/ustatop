import type { Notification } from './entities'

export interface NotificationRepository { list(): Promise<Notification[]> }
