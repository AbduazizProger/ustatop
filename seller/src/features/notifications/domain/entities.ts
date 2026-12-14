import type { IconName } from '../../../shared/ui/icons'

export interface Notification { id: number; icon: IconName; title: string; text: string; time: string; read: boolean; link: string }
