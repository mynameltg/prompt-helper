import { useState } from 'react'
import { Search, Star, Clock, Users, Filter, Download, Heart, Share2 } from 'lucide-react'
import { toast } from 'sonner'

const Templates = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [favorites, setFavorites] = useState<string[]>([])

  const categories = [
    { id: 'all', name: '全部模板', count: 156 },
    { id: 'writing', name: '写作助手', count: 45 },
    { id: 'programming', name: '编程开发', count: 38 },
    { id: 'learning', name: '学习辅助', count: 32 },
    { id: 'office', name: '工作办公', count: 28 },
    { id: 'creative', name: '创意设计', count: 13 }
  ]

  const templates = [
    {
      id: '1',
      title: '小红书爆款文案生成器',
      description: '根据产品特点生成吸引眼球的小红书文案，包含标题、正文和话题标签',
      category: 'writing',
      usage_count: 2847,
      rating: 4.9,
      tags: ['社交媒体', '文案写作', '营销'],
      author: '官方模板',
      created_at: '2024-01-15',
      prompt: '你是一位专业的小红书文案创作者。请根据以下产品信息，创作一篇小红书爆款文案：\n\n产品信息：{产品名称}，{产品特点}\n\n要求：\n1. 标题要吸引眼球，包含emoji\n2. 正文要有真实的使用体验分享\n3. 包含3-5个相关话题标签\n4. 字数在200-300字之间\n5. 语气要亲切自然，像朋友推荐'
    },
    {
      id: '2',
      title: '代码审查助手',
      description: '专业的代码审查提示词，帮助发现潜在问题和优化建议',
      category: 'programming',
      usage_count: 1923,
      rating: 4.8,
      tags: ['代码审查', '编程', '质量保障'],
      author: '技术团队',
      created_at: '2024-01-12',
      prompt: '你是一位资深的代码审查专家。请对以下代码进行全面的代码审查：\n\n代码：\n{代码内容}\n\n请从以下维度进行审查：\n1. 代码规范性和可读性\n2. 潜在的性能问题\n3. 安全漏洞和风险\n4. 设计模式和架构合理性\n5. 错误处理和边界条件\n\n请提供具体的改进建议，并给出重构后的代码示例。'
    },
    {
      id: '3',
      title: '学习计划制定专家',
      description: '根据个人情况制定个性化学习计划，包含时间安排和进度跟踪',
      category: 'learning',
      usage_count: 1654,
      rating: 4.7,
      tags: ['学习计划', '教育', '时间管理'],
      author: '教育专家',
      created_at: '2024-01-10',
      prompt: '你是一位专业的教育规划师。请根据以下信息为我制定一个详细的学习计划：\n\n学习目标：{学习目标}\n当前水平：{当前水平}\n可用时间：{每天可用时间}\n期望完成时间：{期望完成时间}\n\n请提供：\n1. 分阶段的学习目标和里程碑\n2. 每日/每周的具体学习任务安排\n3. 推荐的学习资源和工具\n4. 进度跟踪和评估方法\n5. 可能遇到的困难及解决方案'
    },
    {
      id: '4',
      title: '商业计划书生成器',
      description: '生成专业的商业计划书框架和内容，适用于创业和项目提案',
      category: 'office',
      usage_count: 1432,
      rating: 4.6,
      tags: ['商业计划', '创业', '文档写作'],
      author: '商业顾问',
      created_at: '2024-01-08',
      prompt: '你是一位经验丰富的商业顾问。请帮我撰写一份专业的商业计划书，包含以下内容：\n\n项目基本信息：\n- 项目名称：{项目名称}\n- 产品/服务描述：{产品描述}\n- 目标市场：{目标市场}\n- 商业模式：{商业模式}\n\n请按照以下结构撰写：\n1. 执行摘要\n2. 市场分析\n3. 产品/服务介绍\n4. 商业模式\n5. 营销策略\n6. 运营计划\n7. 财务预测\n8. 风险分析'
    },
    {
      id: '5',
      title: 'LOGO设计理念生成',
      description: '根据品牌特点生成LOGO设计理念和创意方向',
      category: 'creative',
      usage_count: 987,
      rating: 4.8,
      tags: ['LOGO设计', '品牌', '创意'],
      author: '设计师',
      created_at: '2024-01-05',
      prompt: '你是一位资深的品牌设计师。请根据以下品牌信息，提供LOGO设计的创意理念和方向：\n\n品牌信息：\n- 品牌名称：{品牌名称}\n- 品牌定位：{品牌定位}\n- 目标受众：{目标受众}\n- 品牌价值观：{品牌价值观}\n- 行业属性：{行业属性}\n\n请提供：\n1. 设计概念和创意思路\n2. 色彩方案建议\n3. 字体选择建议\n4. 图形元素设计方向\n5. 不同应用场景的适配方案'
    },
    {
      id: '6',
      title: '健康饮食规划师',
      description: '根据个人体质和目标制定健康饮食计划，包含营养搭配建议',
      category: 'life',
      usage_count: 876,
      rating: 4.5,
      tags: ['健康饮食', '营养', '生活方式'],
      author: '营养师',
      created_at: '2024-01-03',
      prompt: '你是一位注册营养师。请根据以下个人信息，制定一份个性化的健康饮食计划：\n\n个人信息：\n- 年龄：{年龄}\n- 性别：{性别}\n- 身高体重：{身高}/{体重}\n- 活动水平：{活动水平}\n- 健康目标：{健康目标}\n- 饮食偏好：{饮食偏好}\n- 过敏/禁忌：{过敏信息}\n\n请提供：\n1. 每日营养需求分析\n2. 一周食谱安排（含具体分量）\n3. 营养素搭配建议\n4. 健康零食推荐\n5. 饮食注意事项'
    },
    {
      id: '7',
      title: '短视频脚本生成器',
      description: '为抖音、快手等平台生成吸引人的短视频脚本和拍摄方案',
      category: 'creative',
      usage_count: 2156,
      rating: 4.7,
      tags: ['短视频', '脚本创作', '内容创作'],
      author: '内容创作团队',
      created_at: '2024-01-18',
      prompt: '你是一位资深的短视频内容创作者。请为以下主题创作一个短视频脚本：\n\n视频主题：{视频主题}\n目标平台：{目标平台}\n视频时长：{视频时长}\n目标受众：{目标受众}\n\n请提供：\n1. 完整的分镜脚本（含镜头、画面、台词）\n2. 拍摄技巧和注意事项\n3. 剪辑建议\n4. 标题和封面文案\n5. 互动引导话术'
    },
    {
      id: '8',
      title: '数据分析报告生成',
      description: '根据数据生成专业的分析报告，包含洞察和建议',
      category: 'office',
      usage_count: 1543,
      rating: 4.6,
      tags: ['数据分析', '报告写作', '商业分析'],
      author: '数据分析师',
      created_at: '2024-01-14',
      prompt: '你是一位资深的数据分析师。请根据以下数据生成一份专业的分析报告：\n\n数据背景：{数据背景}\n分析目标：{分析目标}\n关键指标：{关键指标}\n时间范围：{时间范围}\n\n请提供：\n1. 数据概览和关键发现\n2. 趋势分析和对比分析\n3. 异常数据识别和原因分析\n4. 业务洞察和建议\n5. 后续分析方向'
    },
    {
      id: '9',
      title: '旅游攻略规划师',
      description: '根据出行需求制定详细的旅游攻略，包含路线、预算和注意事项',
      category: 'life',
      usage_count: 1834,
      rating: 4.8,
      tags: ['旅游攻略', '行程规划', '出行指南'],
      author: '旅游达人',
      created_at: '2024-01-16',
      prompt: '你是一位资深的旅游规划师。请根据以下信息制定一份详细的旅游攻略：\n\n出行信息：\n- 目的地：{目的地}\n- 出行时间：{出行时间}\n- 出行天数：{出行天数}\n- 出行人数：{出行人数}\n- 预算范围：{预算范围}\n- 兴趣爱好：{兴趣爱好}\n\n请提供：\n1. 详细的行程安排（含时间、地点、活动）\n2. 交通和住宿推荐\n3. 美食推荐和餐厅清单\n4. 预算明细和省钱技巧\n5. 注意事项和实用贴士'
    },
    {
      id: '10',
      title: 'AI绘画提示词生成',
      description: '为Midjourney、Stable Diffusion等AI绘画工具生成优质提示词',
      category: 'creative',
      usage_count: 2678,
      rating: 4.9,
      tags: ['AI绘画', '提示词', '图像生成'],
      author: 'AI艺术家',
      created_at: '2024-01-20',
      prompt: '你是一位专业的AI绘画提示词工程师。请为以下需求生成优质的AI绘画提示词：\n\n绘画需求：{绘画需求}\n风格偏好：{风格偏好}\n画面要求：{画面要求}\n\n请提供：\n1. 详细的正向提示词（含画质、风格、构图、细节描述）\n2. 负向提示词（避免不需要的元素）\n3. 参数设置建议（如Midjourney的--ar、--q等）\n4. 不同风格的变体提示词'
    }
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    
    return matchesSearch && matchesCategory
  })

  const sortedTemplates = [...filteredTemplates].sort((a, b) => {
    switch (sortBy) {
      case 'popular':
        return b.usage_count - a.usage_count
      case 'rating':
        return b.rating - a.rating
      case 'newest':
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      default:
        return 0
    }
  })

  const handleUseTemplate = (template: any) => {
    toast.success(`正在使用模板：${template.title}`)
    // 这里可以添加跳转到生成器页面的逻辑，并传递模板数据
  }

  const handleFavorite = (templateId: string) => {
    if (favorites.includes(templateId)) {
      setFavorites(favorites.filter(id => id !== templateId))
      toast.success('已取消收藏')
    } else {
      setFavorites([...favorites, templateId])
      toast.success('已添加到收藏')
    }
  }

  const handleShare = (template: any) => {
    if (navigator.share) {
      navigator.share({
        title: template.title,
        text: template.description,
        url: window.location.href
      }).then(() => {
        toast.success('分享成功')
      }).catch(() => {
        toast.error('分享失败')
      })
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(window.location.href)
      toast.success('链接已复制到剪贴板')
    }
  }

  const handleDownload = (template: any) => {
    const data = {
      title: template.title,
      description: template.description,
      prompt: template.prompt,
      category: template.category,
      tags: template.tags
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${template.title.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, '_')}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
    toast.success('模板已下载')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          {/* 页面标题 */}
          <div className="text-center mb-10">
            <h1 className="text-2xl font-bold text-gray-900 mb-3">模板库</h1>
            <p className="text-base text-gray-600">
              精选优质提示词模板，快速开始您的AI创作之旅
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* 左侧边栏 */}
            <div className="lg:w-64 space-y-6">
              {/* 搜索框 */}
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="搜索模板..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              {/* 分类筛选 */}
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
                  分类筛选
                </h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? 'bg-primary-100 text-primary-700 font-medium'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span>{category.name}</span>
                        <span className="text-xs text-gray-500">{category.count}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 排序方式 */}
              <div className="bg-white rounded-2xl p-4 shadow-lg">
                <h3 className="text-sm font-semibold text-gray-900 mb-3">排序方式</h3>
                <div className="space-y-2">
                  {[
                    { value: 'popular', label: '使用次数', icon: <Users className="w-3.5 h-3.5" /> },
                    { value: 'rating', label: '评分最高', icon: <Star className="w-3.5 h-3.5" /> },
                    { value: 'newest', label: '最新发布', icon: <Clock className="w-3.5 h-3.5" /> }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSortBy(option.value)}
                      className={`w-full text-left px-2.5 py-2 rounded-lg transition-colors flex items-center space-x-1.5 ${
                        sortBy === option.value
                          ? 'bg-primary-100 text-primary-700 font-medium'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      {option.icon}
                      <span className="text-sm">{option.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 右侧内容区 */}
            <div className="flex-1">
              {/* 结果统计 */}
              <div className="mb-6">
                <p className="text-gray-600">
                  找到 <span className="font-semibold text-gray-900">{sortedTemplates.length}</span> 个模板
                  {searchTerm && <span>，关键词：<span className="text-primary-600">"{searchTerm}"</span></span>}
                </p>
              </div>

              {/* 模板列表 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sortedTemplates.map((template) => (
                  <div
                    key={template.id}
                    className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
                        {template.title}
                      </h3>
                      <div className="flex items-center space-x-1 text-yellow-400">
                        <Star className="w-3.5 h-3.5 fill-current" />
                        <span className="text-xs font-medium text-gray-600">{template.rating}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-3 line-clamp-3 text-sm">
                      {template.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {template.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                      <div className="flex items-center space-x-3">
                        <span className="flex items-center space-x-1">
                          <Users className="w-3.5 h-3.5" />
                          <span>{template.usage_count} 次使用</span>
                        </span>
                        <span>by {template.author}</span>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleUseTemplate(template)}
                        className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white py-2 px-3 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 text-center text-sm"
                      >
                        立即使用
                      </button>
                      <button
                        onClick={() => handleFavorite(template.id)}
                        className={`px-2.5 py-2 border rounded-lg transition-colors ${
                          favorites.includes(template.id)
                            ? 'border-red-200 bg-red-50 text-red-500'
                            : 'border-gray-200 hover:bg-gray-50 text-gray-400'
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${favorites.includes(template.id) ? 'fill-current' : ''}`} />
                      </button>
                      <button
                        onClick={() => handleShare(template)}
                        className="px-2.5 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-400"
                      >
                        <Share2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handleDownload(template)}
                        className="px-2.5 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-400"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* 空状态 */}
              {sortedTemplates.length === 0 && (
                <div className="text-center py-10">
                  <div className="text-gray-400 mb-4">
                    <Search className="w-12 h-12 mx-auto" />
                  </div>
                  <h3 className="text-sm font-medium text-gray-900 mb-2">未找到相关模板</h3>
                  <p className="text-gray-600 text-sm">试试调整搜索关键词或筛选条件</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Templates