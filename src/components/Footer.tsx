import { Link } from 'react-router-dom'
import { Github, Twitter, Mail, Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">AI</span>
              </div>
              <span className="text-xl font-bold">提示词助手</span>
            </div>
            <p className="text-gray-400">
              让AI更懂你的需求，专业的提示词优化工具
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">产品功能</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link to="/generator" className="hover:text-white transition-colors">智能生成器</Link></li>
              <li><Link to="/templates" className="hover:text-white transition-colors">模板库</Link></li>
              <li><Link to="/learning" className="hover:text-white transition-colors">学习教程</Link></li>
              <li><Link to="/profile" className="hover:text-white transition-colors">个人中心</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">帮助支持</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">使用教程</a></li>
              <li><a href="#" className="hover:text-white transition-colors">常见问题</a></li>
              <li><a href="#" className="hover:text-white transition-colors">联系我们</a></li>
              <li><a href="#" className="hover:text-white transition-colors">反馈建议</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">关于我们</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">公司介绍</a></li>
              <li><a href="#" className="hover:text-white transition-colors">隐私政策</a></li>
              <li><a href="#" className="hover:text-white transition-colors">服务条款</a></li>
              <li><a href="#" className="hover:text-white transition-colors">更新日志</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p className="flex items-center justify-center space-x-2">
            <span>Made with</span>
            <Heart className="w-4 h-4 text-red-500 fill-current" />
            <span>by 提示词助手团队</span>
          </p>
          <p className="mt-2">© 2024 提示词助手. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer