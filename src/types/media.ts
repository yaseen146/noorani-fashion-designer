export type Ratio = '3:4' | '4:5' | '16:9' | '4:3'
export type ImageSource = { src: string; width: number; height: number }
export type Variant = { altKey: string; sources: ImageSource[] }
export interface Asset {
  id: string
  name: string
  ratio: Ratio
  status: 'pending' | 'ready' | 'excluded'
  actual: Variant | null
  model: Variant | null
  modelPairApproved: boolean
}
