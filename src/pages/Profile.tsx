import { useState } from 'react'
import { User, History, Star, Settings, Calendar, TrendingUp, Copy, Trash2, Clock, Users } from 'lucide-react'
import { formatDate } from '@/utils'
import { toast } from 'sonner'

const Profile = () => {
  const [activeTab, setActiveTab] = useState('history')

  // 模拟用户数据
  const user = {
    username: 'AI爱好者',
    email: 'user@example.com',
    plan: 'premium',
    usage_count: 156,
    created_at: '2024-01-01'
  }

  // 模拟历史记录
  const history = [
    {
      id: '1',
      scenario: '写作助手',
      original_requirement: '帮我写一篇关于环保的文章',
      generated_prompt: '【写作助手】\n\n请帮我写一篇关于环保的文章...',
      created_at: '2024-01-20T10:30:00Z'
    },
    {
      id: '2',
      scenario: '编程开发',
      original_requirement: '帮我优化这段Python代码',
      generated_prompt: '【编程开发】\n\n请帮我优化这段Python代码...',
      created_at: '2024-01-19T15:45:00Z'
    },
    {
      id: '3',
      scenario: '学习辅助',
      original_requirement: '解释机器学习的基本概念',
      generated_prompt: '【学习辅助】\n\n请详细解释机器学习的基本概念...',
      created_at: '2024-01-18T09:20:00Z'
    }
  ]

  // 模拟收藏
  const favorites = [
    {
      id: '1',
      title: '小红书爆款文案生成器',
      description: '根据产品特点生成吸引眼球的小红书文案',
      usage_count: 2847,
      rating: 4.9,
      tags: ['社交媒体', '文案写作']
    },
    {
      id: '2',
      title: '代码审查助手',
      description: '专业的代码审查提示词，帮助发现潜在问题',
      usage_count: 1923,
      rating: 4.8,
      tags: ['代码审查', '编程']
    }
  ]

  const stats = [
    { label: '总使用次数', value: user.usage_count, icon: <TrendingUp className="w-5 h-5" /> },
    { label: '节省的时间', value: '12.5小时', icon: <Clock className="w-5 h-5" /> },
    { label: '收藏模板', value: favorites.length, icon: <Star className="w-5 h-5" /> },
    { label: '加入天数', value: '20天', icon: <Calendar className="w-5 h-5" /> }
  ]

  const tabs = [
    { id: 'history', label: '历史记录', icon: <History className="w-4 h-4" /> },
    { id: 'favorites', label: '我的收藏', icon: <Star className="w-4 h-4" /> },
    { id: 'settings', label: '账户设置', icon: <Settings className="w-4 h-4" /> }
  ]

  const handleCopyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt)
    toast.success('已复制到剪贴板')
  }

  // 以下功能暂时注释，后续实现
  /*
  const handleDeleteHistory = (id: string) => {
    // 实际应用中这里应该调用API删除记录
    toast.success('历史记录已删除')
  }

  const handleFavoriteTemplate = (templateId: string) => {
    // 实际应用中这里应该调用API收藏模板
    toast.success('模板已收藏')
  }

  const handleUpdateProfile = () => {
    // 实际应用中这里应该调用API更新用户信息
    toast.success('个人信息已更新')
  }

  const handleUpgradePlan = () => {
    // 实际应用中这里应该跳转到支付页面
    toast.success('正在跳转到升级页面...')
  }

  const handleChangePassword = () => {
    toast.success('正在跳转到密码修改页面...')
  }

  const handleEnableTwoFactor = () => {
    toast.success('正在启用两步验证...')
  }

  const handleDeleteAccount = () => {
    if (confirm('确定要删除账户吗？此操作不可恢复。')) {
      toast.success('账户删除功能已触发')
    }
  }
  */

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* 用户信息卡片 */}
          <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
            <div className="flex items-center space-x-6">
              <div className="w-20 h-20 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                <User className="w-10 h-10 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-xl font-bold text-gray-900">{user.username}</h1>
                <p className="text-gray-600">{user.email}</p>
                <div className="flex items-center space-x-4 mt-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    user.plan === 'premium' 
                      ? 'bg-gradient-to-r from-yellow-100 to-orange-100 text-yellow-800 border border-yellow-200'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {user.plan === 'premium' ? '⭐ 高级会员' : '免费用户'}
                  </span>
                  <span className="text-xs text-gray-500">
                    加入时间：{formatDate(user.created_at)}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 统计信息 */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-primary-500">{stat.icon}</div>
                  <span className="text-xl font-bold text-gray-900">{stat.value}</span>
                </div>
                <p className="text-gray-600 text-xs">{stat.label}</p>
              </div>
            ))}
          </div>

          {/* 标签页导航 */}
          <div className="bg-white rounded-2xl shadow-lg">
            <div className="border-b border-gray-200">
              <nav className="flex space-x-8 px-6">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center space-x-2 py-3 border-b-2 font-medium transition-colors ${
                      activeTab === tab.id
                        ? 'border-primary-500 text-primary-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>
            </div>

            {/* 标签页内容 */}
            <div className="p-6">
              {activeTab === 'history' && (
                <div className="space-y-4">
                  {history.map((item) => (
                    <div key={item.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center space-x-3">
                          <span className="bg-primary-100 text-primary-700 px-2 py-1 rounded-full text-xs font-medium">
                            {item.scenario}
                          </span>
                          <span className="text-xs text-gray-500">
                            {formatDate(item.created_at)}
                          </span>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleCopyPrompt(item.generated_prompt)}
                            className="p-1.5 text-gray-400 hover:text-primary-600 transition-colors"
                            title="复制提示词"
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          <button
                            // onClick={() => handleDeleteHistory(item.id)}
                            className="p-1.5 text-gray-400 hover:text-red-600 transition-colors"
                            title="删除记录"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                      <div className="mb-3">
                        <p className="text-gray-700 font-medium mb-1">原始需求：</p>
                        <p className="text-gray-600 bg-gray-50 p-2.5 rounded-lg text-sm">{item.original_requirement}</p>
                      </div>
                      <div>
                        <p className="text-gray-700 font-medium mb-1">生成的提示词：</p>
                        <pre className="text-gray-600 bg-gray-50 p-2.5 rounded-lg text-xs whitespace-pre-wrap font-mono max-h-32 overflow-y-auto">
                          {item.generated_prompt}
                        </pre>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'favorites' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {favorites.map((template) => (
                    <div key={template.id} className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-base font-semibold text-gray-900">{template.title}</h3>
                        <div className="flex items-center space-x-1 text-yellow-400">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-xs font-medium text-gray-700">{template.rating}</span>
                        </div>
                      </div>
                      <p className="text-gray-600 mb-4">{template.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 text-sm text-gray-500">
                          <span className="flex items-center space-x-1">
                            <Users className="w-4 h-4" />
                            <span>{template.usage_count} 次使用</span>
                          </span>
                        </div>
                        <button className="text-primary-600 hover:text-primary-700 font-medium">
                          使用模板
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="max-w-2xl">
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-base font-semibold text-gray-900 mb-4">账户信息</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">用户名</label>
                          <input
                            type="text"
                            value={user.username}
                            className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-700 mb-2">邮箱地址</label>
                          <input
                            type="email"
                            value={user.email}
                            className="w-full p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">会员状态</h3>
                      <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-6">
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-gray-900">⭐ 高级会员</h4>
                            <p className="text-gray-600 mt-1">享受更多高级功能和模板</p>
                          </div>
                          <button className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-2 rounded-lg font-medium hover:from-yellow-500 hover:to-orange-500 transition-all">
                            续费会员
                          </button>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">安全设置</h3>
                      <div className="space-y-3">
                        <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-gray-900">修改密码</div>
                          <div className="text-sm text-gray-500 mt-1">更新您的账户密码</div>
                        </button>
                        <button className="w-full text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                          <div className="font-medium text-gray-900">两步验证</div>
                          <div className="text-sm text-gray-500 mt-1">增强账户安全性</div>
                        </button>
                      </div>
                    </div>

                    <div>
                      <button className="w-full bg-red-50 text-red-600 py-3 rounded-lg font-medium hover:bg-red-100 transition-colors border border-red-200">
                        删除账户
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile