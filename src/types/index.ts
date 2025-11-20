export interface User {
  id: string
  email: string
  username: string
  plan: 'free' | 'premium' | 'enterprise'
  usage_count: number
  created_at: string
}

export interface Template {
  id: string
  category_id: string
  title: string
  description: string
  content: string
  tags: string[]
  usage_count: number
  rating: number
  is_active: boolean
  created_at: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  sort_order: number
  is_active: boolean
}

export interface PromptHistory {
  id: string
  user_id: string
  scenario: string
  original_requirement: string
  generated_prompt: string
  optimized_prompt: string
  template_id?: string
  score?: number
  parameters: Record<string, any>
  created_at: string
}

export interface GenerateParams {
  scenario: string
  requirement: string
  creativity?: number
  detail_level?: '简洁' | '标准' | '详细'
  output_format?: string
}

export interface PromptParams {
  creativity: number
  detail_level: '简洁' | '标准' | '详细'
  output_format?: string
}

export type Scenario = 
  | '写作助手'
  | '编程开发' 
  | '学习辅助'
  | '工作办公'
  | '创意设计'
  | '生活助手'