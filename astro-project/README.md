# Pose Sketch Converter

一个基于 Astro 和 Supabase 的姿态草图转换应用，允许用户上传图片并生成不同姿态的草图。

## 功能特性

- 🎨 **图片上传**: 支持拖拽和点击上传图片
- 🔄 **姿态转换**: 生成多种姿态的草图
- 🔐 **用户认证**: 基于 Supabase 的注册/登录系统
- 💳 **积分系统**: 用户使用积分来生成图片
- 🚀 **现代化界面**: 使用 Tailwind CSS 构建响应式界面

## 技术栈

- **前端**: Astro 5, TypeScript, Tailwind CSS
- **后端**: Netlify Functions
- **数据库**: Supabase (PostgreSQL)
- **认证**: Supabase Auth
- **AI 服务**: Nano Banana API

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 环境配置

创建 `.env` 文件：

```env
# Supabase 配置
PUBLIC_SUPABASE_URL=https://your-project.supabase.co
PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# AI API 配置
NANO_BANANA_API_KEY=your_api_key
```

### 3. 数据库设置

1. 创建 Supabase 项目
2. 在 SQL 编辑器中运行 `supabase/migrations/001_create_profiles_table.sql`
3. 配置认证设置

### 4. 本地开发

```bash
npm run dev
```

访问 http://localhost:4321

## 项目结构

```
src/
├── components/          # 可重用组件
│   ├── Login.astro     # 登录组件
│   └── ImageGenerator.astro # 图片生成器
├── lib/               # 工具库
│   ├── supabase.ts    # Supabase 客户端
│   ├── api.ts         # API 调用函数
│   └── profile.ts     # 用户配置文件管理
├── layouts/           # 页面布局
│   └── Layout.astro
└── pages/             # 页面路由
    ├── index.astro    # 主页
    └── login.astro    # 登录页
```

## 部署指南

### Netlify 部署

1. 推送代码到 GitHub
2. 在 Netlify 中连接仓库
3. 设置环境变量
4. 自动部署

详细部署说明请参考 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)

## API 端点

### POST /.netlify/functions/generate-image
生成姿态草图图片

**请求体:**
```json
{
  "imageData": "base64_encoded_image",
  "poseSketch": "pose_type"
}
```

**响应:**
```json
{
  "imageUrl": "generated_image_url",
  "remainingCredits": 9
}
```

## 开发指南

### 添加新的姿态类型

在 `src/components/ImageGenerator.astro` 中的 `<select>` 元素添加新选项：

```html
<option value="new_pose">新姿态</option>
```

### 修改积分规则

在 `netlify/functions/generate-image.ts` 中修改积分扣除逻辑。

### 自定义样式

项目使用 Tailwind CSS，可以通过修改类名来调整样式。

## 环境变量说明

| 变量名 | 描述 | 必需 |
|--------|------|------|
| `PUBLIC_SUPABASE_URL` | Supabase 项目 URL | ✅ |
| `PUBLIC_SUPABASE_ANON_KEY` | Supabase 匿名密钥 | ✅ |
| `SUPABASE_URL` | Supabase 服务端 URL | ✅ |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase 服务角色密钥 | ✅ |
| `NANO_BANANA_API_KEY` | AI API 密钥 | ✅ |

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 发起 Pull Request

## 许可证

ISC License

## 支持

如有问题请提交 Issue 或查看 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)。