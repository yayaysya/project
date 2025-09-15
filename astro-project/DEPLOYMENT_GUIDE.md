# 部署和运行指南

## 1. 环境准备

### 1.1 必要工具
- Node.js 18+
- npm 或 yarn
- Git
- Supabase 账号
- Netlify 账号

### 1.2 克隆项目
```bash
git clone your-repo-url
cd astro-project
```

## 2. 本地开发环境设置

### 2.1 安装依赖
```bash
npm install
```

### 2.2 配置环境变量
创建 `.env` 文件：
```env
# Supabase 配置
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...

# AI API 配置
NANO_BANANA_API_KEY=your_api_key_here
```

### 2.3 Supabase 项目设置

1. **创建 Supabase 项目**
   - 访问 [supabase.com](https://supabase.com)
   - 创建新项目
   - 记录项目 URL 和密钥

2. **运行数据库迁移**
   - 进入 Supabase 控制台
   - 打开 SQL 编辑器
   - 复制并运行 `supabase/migrations/001_create_profiles_table.sql` 的内容

3. **配置认证设置**
   - 在 Authentication → Settings 中
   - 确保邮箱确认已启用
   - 配置重定向 URL（本地开发：http://localhost:4321）

### 2.4 启动开发服务器
```bash
npm run dev
```

访问 http://localhost:4321 查看项目

## 3. 生产环境部署

### 3.1 Netlify 部署

#### 方法一：通过 GitHub 连接（推荐）

1. **推送代码到 GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **连接到 Netlify**
   - 登录 [netlify.com](https://netlify.com)
   - 点击 "New site from Git"
   - 选择你的 GitHub 仓库
   - 配置构建设置：
     - Build command: `npm run build`
     - Publish directory: `dist`

3. **设置环境变量**
   在 Netlify 控制台的 Site settings → Environment variables 中添加：
   ```
   PUBLIC_SUPABASE_URL = your_supabase_url
   PUBLIC_SUPABASE_ANON_KEY = your_supabase_anon_key
   SUPABASE_URL = your_supabase_url
   SUPABASE_SERVICE_ROLE_KEY = your_supabase_service_role_key
   NANO_BANANA_API_KEY = your_api_key
   ```

#### 方法二：手动部署

1. **构建项目**
   ```bash
   npm run build
   ```

2. **使用 Netlify CLI 部署**
   ```bash
   npm install -g netlify-cli
   netlify login
   netlify deploy --prod --dir=dist
   ```

### 3.2 Supabase 生产环境配置

1. **更新重定向 URL**
   - 在 Supabase 控制台中
   - Authentication → URL Configuration
   - 添加你的 Netlify 域名到 Site URL

2. **配置安全策略**
   - 启用双因素认证
   - 配置密码强度要求
   - 设置会话过期时间

## 4. 功能测试清单

### 4.1 用户认证测试
- [ ] 用户注册功能
- [ ] 用户登录功能
- [ ] 自动登录状态保持
- [ ] 登出功能

### 4.2 积分系统测试
- [ ] 新用户默认 10 积分
- [ ] 积分扣除功能
- [ ] 积分不足时的错误提示
- [ ] 积分查询功能

### 4.3 图片生成测试
- [ ] 文件上传功能
- [ ] AI API 调用
- [ ] 结果显示
- [ ] 积分扣除确认

### 4.4 错误处理测试
- [ ] 网络错误处理
- [ ] 认证失败处理
- [ ] 服务器错误处理
- [ ] 用户友好的错误提示

## 5. 维护和监控

### 5.1 日志监控
- Netlify Functions 日志
- Supabase 认证日志
- 数据库查询日志

### 5.2 性能优化
- 图片优化和压缩
- CDN 配置
- 缓存策略

### 5.3 安全检查
- 定期更新依赖包
- 检查环境变量安全
- 监控异常访问

## 6. 常见问题解决

### 6.1 构建错误
```bash
# 清理缓存重新安装
rm -rf node_modules package-lock.json
npm install
```

### 6.2 环境变量问题
- 确保所有必需的环境变量都已设置
- 检查变量名是否正确
- 重新部署后验证变量是否生效

### 6.3 Supabase 连接问题
- 检查 Supabase 项目是否正常运行
- 验证 API 密钥是否正确
- 确认数据库迁移已执行

### 6.4 Netlify Functions 问题
- 检查函数文件位置是否正确
- 验证环境变量在 Functions 中是否可用
- 查看 Functions 日志排查错误

## 7. 项目结构说明

```
astro-project/
├── src/
│   ├── components/          # Astro 组件
│   ├── lib/               # 工具库和配置
│   ├── layouts/           # 页面布局
│   └── pages/             # 页面文件
├── netlify/
│   └── functions/         # Netlify Functions
├── supabase/
│   └── migrations/        # 数据库迁移文件
├── public/               # 静态资源
├── dist/                 # 构建输出
├── package.json          # 项目配置
├── astro.config.mjs      # Astro 配置
├── tsconfig.json         # TypeScript 配置
├── netlify.toml          # Netlify 配置
└── README.md             # 项目说明
```