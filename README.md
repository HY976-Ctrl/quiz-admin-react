# Quiz 后台管理系统

基于 Next.js + React + Ant Design 的在线测验管理系统，提供用户管理和题目管理功能。

## 项目简介

这是一个现代化的 Web 管理后台系统，用于管理在线测验平台的用户和题库。系统采用前后端分离架构（目前为前端演示版本，使用 Mock 数据），提供直观的管理界面和完整的增删改查功能。

## 技术栈

- **框架**: Next.js 16.0.10
- **UI 库**: React 19.2.1
- **组件库**: Ant Design 6.1.1
- **样式**: Tailwind CSS 4.0
- **语言**: JavaScript (ES6+)
- **包管理**: npm / yarn / pnpm / bun

## 功能特性

### 用户管理

- 用户列表展示（支持分页）
- 搜索用户（按用户名）
- 添加新用户
- 编辑用户信息
- 删除用户
- 管理员权限设置

### 题目管理

- 题目列表展示（支持分页）
- 搜索题目（按问题关键词）
- 添加新题目（单选题，四个选项）
- 编辑题目内容
- 删除题目

### 权限控制

- 管理员登录验证
- 非管理员用户访问限制
- 退出登录功能

## 环境要求

- Node.js 18.0 或更高版本
- npm 9.0+ / yarn 1.22+ / pnpm 8.0+ / bun 1.0+

## 安装步骤

1. 克隆或下载项目到本地
2. 进入项目目录

```bash
cd quiz-admin-react
```

3. 安装依赖

```bash
npm install
# 或
yarn install
# 或
pnpm install
# 或
bun install
```

## 运行项目

### 开发环境

启动开发服务器：

```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
# 或
bun dev
```

开发服务器将在 [http://localhost:3000](http://localhost:3000) 启动。

### 生产构建

```bash
# 构建生产版本
npm run build

# 启动生产服务器
npm run start
```

### 代码检查

```bash
npm run lint
```

## 项目结构

```
quiz-admin-react/
├── src/
│   └── app/
│       ├── admin/
│       │   └── page.js          # 管理后台主页面
│       ├── globals.css          # 全局样式
│       ├── layout.js            # 根布局（配置 Ant Design）
│       ├── page.js              # 首页
│       └── favicon.ico          # 网站图标
├── public/                      # 静态资源
├── .gitignore                   # Git 忽略文件
├── eslint.config.mjs            # ESLint 配置
├── jsconfig.json                # JavaScript 配置
├── next.config.mjs              # Next.js 配置
├── package.json                 # 项目依赖
├── postcss.config.mjs           # PostCSS 配置
└── README.md                    # 项目说明文档
```

## 使用说明

### 访问管理后台

1. 启动项目后，访问 `/admin` 路径进入管理后台
2. 系统会检查 localStorage 中的 `isAdmin` 标识
3. 只有管理员用户才能访问管理功能

### 默认 Mock 数据

**用户数据**（8个用户）：

- admin / admin123（管理员）
- user1 / pass123
- user2 / pass456
- 等...

**题目数据**（6道题）：

- JavaScript、React、HTML、CSS、Vue.js、Node.js 相关题目

### 主要功能操作

#### 用户管理

1. 点击"用户管理"菜单
2. 可通过用户名搜索用户
3. 点击"添加用户"按钮创建新用户
4. 点击"编辑"修改用户信息
5. 点击"删除"移除用户（需确认）
6. 支持设置用户为管理员

#### 题目管理

1. 点击"题目管理"菜单
2. 可通过关键词搜索题目
3. 点击"添加题目"创建新题目
4. 填写问题、四个选项（A/B/C/D）和正确答案
5. 点击"编辑"修改题目内容
6. 点击"删除"移除题目（需确认）

## 部署说明

### Vercel 部署（推荐）

1. 将代码推送到 GitHub
2. 在 [Vercel](https://vercel.com) 导入项目
3. Vercel 会自动检测 Next.js 并配置构建设置
4. 点击部署即可
