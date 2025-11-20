import { Link, useNavigate } from 'react-router-dom'
import { ArrowRight, Sparkles, Zap, Target, Users } from 'lucide-react'
import { toast } from 'sonner'

const Home = () => {
  const navigate = useNavigate()
  const popularTemplates = [
    {
      id: '1',
      title: '写作助手',
      description: '专业的文章写作和内容创作提示词',
      usage_count: 1250,
      rating: 4.8,
      icon: '✍️'
    },
    {
      id: '2', 
      title: '编程开发',
      description: '代码生成和技术问题解答',
      usage_count: 980,
      rating: 4.9,
      icon: '💻'
    },
    {
      id: '3',
      title: '学习辅助',
      description: '知识学习和教育辅导',
      usage_count: 756,
      rating: 4.7,
      icon: '📚'
    },
    {
      id: '4',
      title: '工作办公',
      description: '职场应用和办公效率提升',
      usage_count: 642,
      rating: 4.6,
      icon: '💼'
    },
    {
      id: '5',
      title: '创意设计',
      description: '创意构思和设计灵感',
      usage_count: 534,
      rating: 4.8,
      icon: '🎨'
    },
    {
      id: '6',
      title: '生活助手',
      description: '日常生活和实用建议',
      usage_count: 423,
      rating: 4.5,
      icon: '🏠'
    }
  ]

  const features = [
    {
      icon: <Sparkles className="w-8 h-8 text-primary-500" />,
      title: '智能生成',
      description: '基于AI理解自动生成个性化提示词，让AI更懂你的需求'
    },
    {
      icon: <Zap className="w-8 h-8 text-primary-500" />,
      title: '实时预览',
      description: '即时显示生成结果，支持参数调节，所见即所得'
    },
    {
      icon: <Target className="w-8 h-8 text-primary-500" />,
      title: '场景化引导',
      description: '12+常用场景分类，快速定位需求，零门槛使用'
    },
    {
      icon: <Users className="w-8 h-8 text-primary-500" />,
      title: '社区共享',
      description: '丰富的模板库，用户共享优质提示词，持续优化'
    }
  ]

  const handleQuickStart = () => {
    toast.success('正在跳转到生成器...')
    setTimeout(() => {
      navigate('/generator')
    }, 1000)
  }

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-white to-primary-100 py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 to-primary-600/5"></div>
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              让AI更懂你的需求
            </h1>
            <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed">
              专业的AI提示词优化工具，通过智能化的提示词生成和优化，
              <br className="hidden md:block" />
              提升您与AI交互的效率和质量
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                to="/generator"
                onClick={handleQuickStart}
                className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:from-primary-600 hover:to-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center space-x-2 text-sm"
              >
                <span>立即开始</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/templates"
                className="bg-white text-primary-600 px-5 py-2.5 rounded-xl font-semibold border-2 border-primary-200 hover:border-primary-300 hover:bg-primary-50 transition-all duration-300 text-sm"
              >
                浏览模板
              </Link>
            </div>
          </div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-primary-300 rounded-full opacity-15 animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-primary-400 rounded-full opacity-10 animate-float" style={{animationDelay: '2s'}}></div>
      </section>

      {/* Popular Templates */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              热门模板
            </h2>
            <p className="text-base text-gray-600">
              精选最受欢迎的提示词模板，一键使用
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {popularTemplates.map((template) => (
              <div
                key={template.id}
                className="bg-white rounded-2xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  <div className="text-xl mr-3">{template.icon}</div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900">{template.title}</h3>
                    <p className="text-gray-600 text-xs">{template.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-3 text-sm text-gray-500">
                    <span>使用 {template.usage_count} 次</span>
                    <div className="flex items-center">
                      <span className="text-yellow-400 mr-1">★</span>
                      <span>{template.rating}</span>
                    </div>
                  </div>
                </div>
                
                <Link
                  to={`/generator?template=${template.id}`}
                  className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-2.5 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 flex items-center justify-center space-x-2 text-sm"
                >
                  <span>立即使用</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-10">
            <Link
              to="/templates"
              className="text-primary-600 hover:text-primary-700 font-medium flex items-center justify-center space-x-2"
            >
              <span>查看全部模板</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-14 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              为什么选择我们
            </h2>
            <p className="text-base text-gray-600">
              专业、智能、易用的提示词优化解决方案
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-base font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-xs">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 bg-gradient-to-r from-primary-500 to-primary-600">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-3">
              开始您的AI提示词优化之旅
            </h2>
            <p className="text-base text-primary-100 mb-5">
              立即体验智能化的提示词生成，让AI更好地为您服务
            </p>
            <Link
              to="/generator"
              className="bg-white text-primary-600 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 mx-auto w-fit text-sm"
            >
              <span>免费开始</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home