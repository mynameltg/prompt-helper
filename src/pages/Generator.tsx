import { useState } from 'react'
import { Copy, RefreshCw, Settings, Sparkles } from 'lucide-react'
import { toast } from 'sonner'
import { copyToClipboard } from '@/utils'

const Generator = () => {
  // 添加预设需求模板
  const presetRequirements = {
    writing: [
      '帮我写一篇关于人工智能发展的科普文章，目标读者是普通大众，要求通俗易懂，字数在1000字左右',
      '为我的产品撰写一份小红书推广文案，产品是一款智能手表，要求突出健康监测功能',
      '帮我起草一封专业的商务邮件，内容是向客户介绍我们的新服务方案'
    ],
    programming: [
      '请用Python实现一个快速排序算法，要求包含详细注释和测试用例',
      '帮我优化这段JavaScript代码，提高性能和可读性：function fibonacci(n) { return n <= 1 ? n : fibonacci(n-1) + fibonacci(n-2); }',
      '解释什么是递归函数，并提供一个实际的编程例子'
    ],
    learning: [
      '用简单易懂的语言解释机器学习的基本概念，适合高中生理解',
      '帮我制定一个为期一个月的英语学习计划，我每天有2小时的学习时间',
      '解释牛顿三大运动定律，并提供生活中的实际例子'
    ],
    office: [
      '帮我制作一份项目进度报告模板，包含关键里程碑和风险评估',
      '撰写一份会议纪要模板，适用于技术团队的项目讨论会议',
      '帮我准备一份面试问题清单，针对前端开发工程师职位'
    ],
    creative: [
      '为我的咖啡馆设计一个LOGO理念，要求体现温馨和品质感',
      '帮我构思一个短视频创意，主题是环保生活，时长30秒',
      '为新产品发布会设计一个创意主题，产品是一款智能家居系统'
    ],
    life: [
      '帮我制定一周的健康饮食计划，我有轻度高血压需要注意',
      '提供几个适合上班族的简单运动方案，每天15分钟左右',
      '帮我规划一次3天的周末旅行，预算2000元，喜欢自然风光'
    ]
  }

  const outputFormats = [
    { value: '', label: '自动选择' },
    { value: 'markdown', label: 'Markdown格式' },
    { value: 'json', label: 'JSON格式' },
    { value: 'plain', label: '纯文本格式' },
    { value: 'structured', label: '结构化格式' }
  ]

  // 添加更多输出格式
  const extendedOutputFormats = [
    ...outputFormats,
    { value: 'xml', label: 'XML格式' },
    { value: 'yaml', label: 'YAML格式' },
    { value: 'csv', label: 'CSV格式' }
  ]
  const [selectedScenario, setSelectedScenario] = useState('')
  const [requirement, setRequirement] = useState('')
  const [generatedPrompt, setGeneratedPrompt] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [creativity, setCreativity] = useState(0.7)
  const [detailLevel, setDetailLevel] = useState<'简洁' | '标准' | '详细'>('标准')
  const [outputFormat, setOutputFormat] = useState('')
  const [showPresets, setShowPresets] = useState(false)

  const scenarios = [
    { id: 'writing', name: '写作助手', icon: '✍️', description: '文章写作、内容创作' },
    { id: 'programming', name: '编程开发', icon: '💻', description: '代码生成、技术解答' },
    { id: 'learning', name: '学习辅助', icon: '📚', description: '知识学习、教育辅导' },
    { id: 'office', name: '工作办公', icon: '💼', description: '职场应用、办公效率' },
    { id: 'creative', name: '创意设计', icon: '🎨', description: '创意构思、设计灵感' },
    { id: 'life', name: '生活助手', icon: '🏠', description: '日常生活、实用建议' }
  ]

  const handleGenerate = async () => {
    if (!selectedScenario) {
      toast.error('请选择使用场景')
      return
    }
    if (!requirement.trim()) {
      toast.error('请输入您的需求')
      return
    }

    setIsGenerating(true)
    
    // 模拟AI生成过程
    setTimeout(() => {
      const mockPrompt = `【${scenarios.find(s => s.id === selectedScenario)?.name}】

请帮我${requirement}

要求：
- 创意度：${Math.round(creativity * 100)}%
- 详细程度：${detailLevel}
${outputFormat ? `- 输出格式：${outputFormat}` : ''}

请确保内容专业、准确、有创意，并且符合我的具体需求。`
      
      setGeneratedPrompt(mockPrompt)
      setIsGenerating(false)
      toast.success('提示词生成成功！')
    }, 2000)
  }

  const handleCopy = async () => {
    if (!generatedPrompt) return
    try {
      await copyToClipboard(generatedPrompt)
      toast.success('已复制到剪贴板')
    } catch (error) {
      toast.error('复制失败，请手动复制')
    }
  }

  const handleUsePreset = (preset: string) => {
    setRequirement(preset)
    setShowPresets(false)
    toast.success('已应用预设模板')
  }

  const handleReset = () => {
    setSelectedScenario('')
    setRequirement('')
    setGeneratedPrompt('')
    setCreativity(0.7)
    setDetailLevel('标准')
    setOutputFormat('')
    toast.info('已重置所有设置')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-3 flex items-center justify-center space-x-3">
              <Sparkles className="w-8 h-8 text-primary-500" />
              <span>智能提示词生成器</span>
            </h1>
            <p className="text-lg text-gray-600">
              选择场景，描述需求，让AI为您生成专业的提示词
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 左侧：输入区域 */}
            <div className="space-y-6">
              {/* 预设模板快捷选择 */}
              {selectedScenario && (
                <div className="bg-white rounded-2xl p-5 shadow-lg">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-semibold text-gray-900">快捷模板</h3>
                    <button
                      onClick={() => setShowPresets(!showPresets)}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                    >
                      {showPresets ? '收起' : '展开'}
                    </button>
                  </div>
                  {showPresets && (
                    <div className="space-y-2">
                      {presetRequirements[selectedScenario as keyof typeof presetRequirements]?.map((preset, index) => (
                        <button
                          key={index}
                          onClick={() => handleUsePreset(preset)}
                          className="w-full text-left p-2.5 bg-gray-50 hover:bg-primary-25 rounded-lg transition-colors text-sm text-gray-700 hover:text-primary-700 border border-gray-200 hover:border-primary-300"
                        >
                          {preset.length > 60 ? preset.substring(0, 60) + '...' : preset}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* 场景选择 */}
              <div className="bg-white rounded-2xl p-5 shadow-lg">
                <h3 className="text-base font-semibold text-gray-900 mb-3">选择使用场景</h3>
                <div className="grid grid-cols-2 gap-3">
                  {scenarios.map((scenario) => (
                    <button
                      key={scenario.id}
                      onClick={() => setSelectedScenario(scenario.id)}
                      className={`p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                        selectedScenario === scenario.id
                          ? 'border-primary-500 bg-primary-50 text-primary-700'
                          : 'border-gray-200 hover:border-primary-300 hover:bg-primary-25'
                      }`}
                    >
                      <div className="text-xl mb-1">{scenario.icon}</div>
                      <div className="text-sm font-medium">{scenario.name}</div>
                      <div className="text-xs text-gray-500 mt-0.5">{scenario.description}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* 需求输入 */}
              <div className="bg-white rounded-2xl p-5 shadow-lg">
                <h3 className="text-base font-semibold text-gray-900 mb-3">描述您的需求</h3>
                <textarea
                  value={requirement}
                  onChange={(e) => setRequirement(e.target.value)}
                  placeholder="请详细描述您想要AI帮您做什么..."
                  className="w-full h-28 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none text-sm"
                />
                <div className="flex justify-between items-center mt-2">
                  <span className="text-sm text-gray-500">
                    {requirement.length}/500 字符
                  </span>
                  <span className="text-sm text-gray-500">
                    越详细越好
                  </span>
                </div>
              </div>

              {/* 参数设置 */}
              <div className="bg-white rounded-2xl p-5 shadow-lg">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-semibold text-gray-900">高级设置</h3>
                  <Settings className="w-5 h-5 text-gray-400" />
                </div>
                
                {/* 创意度 */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-medium text-gray-700">创意度</label>
                    <span className="text-sm text-gray-500">{Math.round(creativity * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={creativity}
                    onChange={(e) => setCreativity(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                </div>

                {/* 详细程度 */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-gray-700 mb-2 block">详细程度</label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['简洁', '标准', '详细'] as const).map((level) => (
                      <button
                        key={level}
                        onClick={() => setDetailLevel(level)}
                        className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                          detailLevel === level
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 输出格式 */}
                <div>
                  <label className="text-sm font-medium text-gray-700 mb-2 block">输出格式</label>
                  <select
                    value={outputFormat}
                    onChange={(e) => setOutputFormat(e.target.value)}
                    className="w-full p-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
                  >
                    {extendedOutputFormats.map((format) => (
                      <option key={format.value} value={format.value}>
                        {format.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* 操作按钮 */}
              <div className="flex space-x-3">
                <button
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isGenerating ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span className="text-sm">生成中...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span className="text-sm">生成提示词</span>
                    </>
                  )}
                </button>
                
                <button
                  onClick={handleReset}
                  className="px-4 py-2.5 border-2 border-gray-200 rounded-xl font-semibold text-gray-700 hover:border-gray-300 hover:bg-gray-50 transition-all duration-200 text-sm"
                >
                  重置
                </button>
              </div>
            </div>

            {/* 右侧：输出区域 */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl p-5 shadow-lg min-h-[400px]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-semibold text-gray-900">生成的提示词</h3>
                  {generatedPrompt && (
                    <div className="flex space-x-2">
                      <button
                        onClick={handleCopy}
                        className="flex items-center space-x-1 px-2 py-1.5 bg-primary-100 text-primary-700 rounded-lg hover:bg-primary-200 transition-colors text-sm"
                      >
                        <Copy className="w-4 h-4" />
                        <span>复制</span>
                      </button>
                    </div>
                  )}
                </div>
                
                {generatedPrompt ? (
                  <div className="relative">
                    <pre className="bg-gray-50 p-4 rounded-lg text-sm text-gray-800 whitespace-pre-wrap font-mono leading-relaxed max-h-96 overflow-y-auto">
                      {generatedPrompt}
                    </pre>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-64 text-gray-500">
                    <div className="text-center">
                      <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <p>请选择场景并描述需求，然后点击生成按钮</p>
                    </div>
                  </div>
                )}
              </div>

              {/* 使用提示 */}
              {generatedPrompt && (
                <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-2xl p-6 border border-primary-200">
                  <h4 className="font-semibold text-primary-800 mb-3">💡 使用提示</h4>
                  <ul className="text-sm text-primary-700 space-y-2">
                    <li>• 复制生成的提示词到您喜欢的AI工具中</li>
                    <li>• 可以根据实际效果调整参数重新生成</li>
                    <li>• 建议保存常用的提示词到个人收藏</li>
                    <li>• 生成的提示词会自动保存到历史记录</li>
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Generator