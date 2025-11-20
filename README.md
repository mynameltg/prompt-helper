# 提示词助手

一个专业的AI提示词优化工具，帮助用户通过简单直观的界面，快速生成高质量的AI提示词。

## 功能特性

- 🎯 **场景化引导** - 12+常用场景分类，快速定位需求
- 🤖 **智能生成** - 基于AI理解自动生成个性化提示词  
- ⚡ **实时预览** - 即时显示生成结果，支持参数调节
- 📚 **模板库** - 丰富的提示词模板，支持收藏管理
- 📊 **历史记录** - 自动保存使用记录，方便回顾

## 技术栈

- **前端**: React 18 + TypeScript + TailwindCSS + Vite
- **后端**: Supabase (认证、数据库、存储)
- **AI集成**: OpenAI GPT-4 + Claude + 文心一言
- **部署**: Vercel + Supabase

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── components/     # 可复用组件
├── pages/          # 页面组件
├── hooks/          # 自定义Hook
├── utils/          # 工具函数
├── stores/         # 状态管理
└── types/          # 类型定义
```