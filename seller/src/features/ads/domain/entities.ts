export type Slot = 'catalog' | 'banner' | 'feed'
export type CampaignStatus = 'on' | 'moderation' | 'finished'

export interface Campaign {
  id: number
  name: string
  slot: Slot
  productId: number
  status: CampaignStatus
  budget: number
  spent: number
  views: number
  clicks: number
  orders: number
}
