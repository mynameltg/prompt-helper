import { BookOpen, Video, FileText, Award, ArrowRight, Play, CheckCircle, Clock, Users, Star, Download, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { toast } from 'sonner'

const Learning = () => {
  const [completedTutorials, setCompletedTutorials] = useState<string[]>([])
  const [currentVideo, setCurrentVideo] = useState<string | null>(null)

  const tutorials = [
    {
      id: '1',
      title: '新手入门：什么是提示词？',
      description: '了解提示词的基本概念和重要性',
      type: 'video',
      duration: '5分钟',
      difficulty: '初级',
      views: 12580,
      rating: 4.8,
      content: '提示词是与AI对话的关键，本教程将带您了解提示词的基本概念、作用原理以及为什么需要学习提示词技巧。'
    },
    {
      id: '2',
      title: '如何编写有效的提示词',
      description: '掌握编写高质量提示词的基本技巧',
      type: 'article',
      duration: '8分钟',
      difficulty: '初级',
      views: 9876,
      rating: 4.7,
      content: '学习提示词的基本结构，包括任务描述、上下文信息、输出要求等核心要素。'
    },
    {
      id: '3',
      title: '提示词优化的5个原则',
      description: '学习提示词优化的核心原则和方法',
      type: 'video',
      duration: '12分钟',
      difficulty: '中级',
      views: 7654,
      rating: 4.9,
      content: '深入理解明确性、具体性、结构化、上下文和迭代优化这五个核心原则。'
    },
    {
      id: '4',
      title: '不同场景的提示词策略',
      description: '针对不同使用场景的最佳实践',
      type: 'article',
      duration: '15分钟',
      difficulty: '中级',
      views: 5432,
      rating: 4.6,
      content: '针对写作、编程、学习、工作等不同场景，提供专门的提示词策略和技巧。'
    },
    {
      id: '5',
      title: '高级提示词技巧',
      description: '掌握进阶的提示词编写技巧',
      type: 'video',
      duration: '18分钟',
      difficulty: '高级',
      views: 4321,
      rating: 4.8,
      content: '学习链式思考、角色扮演、few-shot学习等高级提示词技巧。'
    },
    {
      id: '6',
      title: '提示词调试与优化',
      description: '如何分析和改进提示词效果',
      type: 'article',
      duration: '20分钟',
      difficulty: '高级',
      views: 3210,
      rating: 4.9,
      content: '系统性学习如何分析AI回复，识别问题并优化提示词。'
    }
  ]

  const bestPractices = [
    {
      title: '明确具体',
      description: '提供清晰、具体的指令和要求，避免模糊不清的表达',
      example: '不要只说"写一篇文章"，而是说"写一篇关于环保重要性的800字科普文章"',
      category: '基础技巧',
      importance: '核心'
    },
    {
      title: '结构化表达',
      description: '使用清晰的结构和格式，让AI更容易理解您的需求',
      example: '使用列表、步骤、分类等方式组织您的要求',
      category: '基础技巧',
      importance: '核心'
    },
    {
      title: '提供上下文',
      description: '给出必要的背景信息和上下文，帮助AI更好地理解场景',
      example: '说明目标受众、使用场景、期望的语调等',
      category: '基础技巧',
      importance: '核心'
    },
    {
      title: '迭代优化',
      description: '根据AI的回复不断调整和优化提示词',
      example: '分析AI的回复，找出可以改进的地方',
      category: '进阶技巧',
      importance: '重要'
    },
    {
      title: '角色设定',
      description: '为AI设定特定的角色或专业背景',
      example: '"你是一位资深的市场营销专家，请为我的产品制定营销策略..."',
      category: '进阶技巧',
      importance: '重要'
    },
    {
      title: '示例引导',
      description: '提供具体的例子来引导AI理解您的期望',
      example: '"请参考以下写作风格：[具体例子]，用类似的风格写..."',
      category: '进阶技巧',
      importance: '重要'
    }
  ]

  const caseStudies = [
    {
      title: '内容创作案例',
      before: '帮我写点东西',
      after: '请帮我写一篇关于人工智能在教育领域应用的1500字文章，目标读者是教育工作者，语调专业但易懂，包含具体的应用案例和未来展望',
      improvement: '从模糊的请求到具体的需求描述，包含目标、受众、语调等关键信息',
      category: '写作',
      difficulty: '初级'
    },
    {
      title: '编程辅助案例',
      before: '写个排序算法',
      after: '请用Python实现一个快速排序算法，要求包含详细的注释说明算法原理，添加错误处理，并提供几个测试用例',
      improvement: '明确了编程语言、算法类型、注释要求、错误处理和测试需求',
      category: '编程',
      difficulty: '中级'
    },
    {
      title: '商业分析案例',
      before: '分析下市场',
      after: '你是一位资深的市场分析师，请分析中国新能源汽车市场的发展趋势，重点关注2023-2025年的市场规模、竞争格局、政策影响，并提供数据来源',
      improvement: '设定了专业角色，明确了分析对象、时间范围、关注要点和数据要求',
      category: '商业',
      difficulty: '高级'
    },
    {
      title: '学习规划案例',
      before: '帮我制定学习计划',
      after: '我是计算机专业大三学生，想学习机器学习，有Python基础但数学较弱。请为我制定一个3个月的学习计划，包含具体的学习资源、时间安排和项目实践，目标是能独立完成一个机器学习项目',
      improvement: '提供了详细的背景信息、基础水平、时间限制、具体目标和期望成果',
      category: '学习',
      difficulty: '中级'
    }
  ]

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="w-5 h-5" />
      case 'article':
        return <FileText className="w-5 h-5" />
      default:
        return <BookOpen className="w-5 h-5" />
    }
  }

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '初级':
        return 'bg-green-100 text-green-800'
      case '中级':
        return 'bg-yellow-100 text-yellow-800'
      case '高级':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const handleStartLearning = (tutorial: any) => {
    if (tutorial.type === 'video') {
      setCurrentVideo(tutorial.id)
      toast.success(`开始播放：${tutorial.title}`)
    } else {
      toast.success(`开始学习：${tutorial.title}`)
      // 模拟文章阅读
      setTimeout(() => {
        handleCompleteTutorial(tutorial.id)
      }, 2000)
    }
  }

  const handleCompleteTutorial = (tutorialId: string) => {
    if (!completedTutorials.includes(tutorialId)) {
      setCompletedTutorials([...completedTutorials, tutorialId])
      toast.success('恭喜完成教程！')
    }
  }

  const handleDownloadMaterial = (type: string) => {
    const materials = {
      cheatsheet: '提示词速查表.pdf',
      template: '常用模板库.docx',
      guide: '完整指南.pdf'
    }
    toast.success(`正在下载：${materials[type as keyof typeof materials]}`)
  }

  const handleShareContent = (content: string) => {
    if (navigator.share) {
      navigator.share({
        title: '提示词学习教程',
        text: content,
        url: window.location.href
      }).then(() => {
        toast.success('分享成功')
      }).catch(() => {
        toast.error('分享失败')
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      toast.success('链接已复制到剪贴板')
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* 页面标题 */}
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">学习教程</h1>
            <p className="text-lg text-gray-600">
              掌握提示词编写技巧，提升AI使用效果
            </p>
          </div>

          {/* 教程列表 */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900 flex items-center">
                <BookOpen className="w-6 h-6 mr-3 text-primary-500" />
                学习教程
                <span className="ml-3 text-sm font-normal text-gray-500">
                  已完成 {completedTutorials.length}/{tutorials.length}
                </span>
              </h2>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleDownloadMaterial('cheatsheet')}
                  className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
                >
                  <Download className="w-4 h-4" />
                  <span className="text-sm">下载资料</span>
                </button>
                <Link
                  to="/templates"
                  className="text-primary-600 hover:text-primary-700 font-medium flex items-center"
                >
                  <span>查看全部</span>
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tutorials.map((tutorial) => (
                <div
                  key={tutorial.id}
                  className={`bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer relative ${
                    completedTutorials.includes(tutorial.id) ? 'ring-2 ring-green-500' : ''
                  }`}
                >
                  {completedTutorials.includes(tutorial.id) && (
                    <div className="absolute top-3 right-3">
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    </div>
                  )}
                  
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 bg-primary-100 text-primary-600 rounded-lg">
                        {getTypeIcon(tutorial.type)}
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-gray-900">{tutorial.title}</h3>
                        <p className="text-gray-600 mt-1 text-sm">{tutorial.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <span className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{tutorial.duration}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Users className="w-3.5 h-3.5" />
                        <span>{tutorial.views.toLocaleString()}</span>
                      </span>
                      <span className="flex items-center space-x-1">
                        <Star className="w-3.5 h-3.5 text-yellow-400 fill-current" />
                        <span>{tutorial.rating}</span>
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDifficultyColor(tutorial.difficulty)}`}>
                        {tutorial.difficulty}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleStartLearning(tutorial)}
                      className="flex-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white px-3 py-2 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 text-sm flex items-center justify-center space-x-2"
                    >
                      {tutorial.type === 'video' ? (
                        <>
                          <Play className="w-3.5 h-3.5" />
                          <span>播放</span>
                        </>
                      ) : (
                        <>
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>阅读</span>
                        </>
                      )}
                    </button>
                    <button
                      onClick={() => handleShareContent(tutorial.content)}
                      className="px-2.5 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors text-gray-400"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 最佳实践 */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-8 flex items-center">
                <Award className="w-6 h-6 mr-3 text-primary-500" />
                最佳实践
              </h2>
              <div className="flex space-x-3">
                <button
                  onClick={() => handleDownloadMaterial('template')}
                  className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
                >
                  <Download className="w-4 h-4" />
                  <span className="text-sm">下载模板</span>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {bestPractices.map((practice, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-semibold text-gray-900">
                      {practice.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      practice.importance === '核心' 
                        ? 'bg-red-100 text-red-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {practice.importance}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4 text-sm">{practice.description}</p>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-sm text-gray-700 font-medium mb-2">示例：</p>
                    <p className="text-sm text-gray-600">{practice.example}</p>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      {practice.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 案例分析 */}
          <section className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-8">
                案例分析
              </h2>
              <button
                onClick={() => handleDownloadMaterial('guide')}
                className="flex items-center space-x-2 text-primary-600 hover:text-primary-700 font-medium"
              >
                <Download className="w-4 h-4" />
                <span className="text-sm">下载完整指南</span>
              </button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {caseStudies.map((study, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {study.title}
                    </h3>
                    <div className="flex space-x-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        study.difficulty === '初级' 
                          ? 'bg-green-100 text-green-800'
                          : study.difficulty === '中级'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                      }`}>
                        {study.difficulty}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                        {study.category}
                      </span>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <span className="w-3 h-3 bg-red-500 rounded-full mr-2"></span>
                        优化前
                      </h4>
                      <div className="bg-red-50 p-3 rounded-lg border border-red-200">
                        <p className="text-gray-700 text-sm">{study.before}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2 flex items-center">
                        <span className="w-3 h-3 bg-green-500 rounded-full mr-2"></span>
                        优化后
                      </h4>
                      <div className="bg-green-50 p-3 rounded-lg border border-green-200">
                        <p className="text-gray-700 text-sm">{study.after}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 p-3 bg-primary-50 rounded-lg border border-primary-200">
                    <h4 className="font-medium text-primary-800 mb-2">改进要点：</h4>
                    <p className="text-primary-700 text-sm">{study.improvement}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 视频播放模态框 */}
          {currentVideo && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <div className="bg-white rounded-2xl p-6 max-w-2xl w-full">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {tutorials.find(t => t.id === currentVideo)?.title}
                  </h3>
                  <button
                    onClick={() => setCurrentVideo(null)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>
                <div className="bg-gray-100 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Play className="w-8 h-8 text-primary-600" />
                  </div>
                  <p className="text-gray-600 mb-4">视频播放区域</p>
                  <button
                    onClick={() => {
                      handleCompleteTutorial(currentVideo)
                      setCurrentVideo(null)
                    }}
                    className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-6 py-2 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200"
                  >
                    完成学习
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* CTA */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
              <h3 className="text-xl font-bold mb-4">准备好提升您的提示词技能了吗？</h3>
              <p className="text-primary-100 mb-6">立即开始使用我们的智能生成器，实践您学到的技巧</p>
              <Link
                to="/generator"
                className="bg-white text-primary-600 px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-colors inline-flex items-center space-x-2 text-sm"
              >
                <span>立即开始</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Learning