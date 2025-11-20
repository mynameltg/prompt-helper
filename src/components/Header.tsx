import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-7 h-7 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-bold bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
              提示词助手
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/generator" className="text-gray-700 hover:text-primary-600 font-medium transition-colors text-xs">
              生成器
            </Link>
            <Link to="/templates" className="text-gray-700 hover:text-primary-600 font-medium transition-colors text-xs">
              模板库
            </Link>
            <Link to="/learning" className="text-gray-700 hover:text-primary-600 font-medium transition-colors text-xs">
              学习教程
            </Link>
            <Link to="/profile" className="text-gray-700 hover:text-primary-600 font-medium transition-colors text-xs">
              个人中心
            </Link>
          </nav>
          
          <div className="flex items-center space-x-3">
            <Link to="/auth/login" className="text-gray-700 hover:text-primary-600 font-medium transition-colors text-xs">
              登录
            </Link>
            <Link 
              to="/auth/register" 
              className="bg-gradient-to-r from-primary-500 to-primary-600 text-white px-2.5 py-1 rounded-lg font-medium hover:from-primary-600 hover:to-primary-700 transition-all duration-200 shadow-md hover:shadow-lg text-xs"
            >
              免费注册
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header