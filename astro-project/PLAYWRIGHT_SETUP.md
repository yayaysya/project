# Playwright MCP 安装指南

## 安装完成 ✅

Playwright 已成功安装到你的 Claude Code 环境中。

### 版本信息
- Playwright 版本: 1.55.0
- 浏览器: Chromium, Firefox, WebKit
- 系统依赖: 已安装

## 使用方法

### 1. 基本使用
在 Claude Code 中，你现在可以使用 Playwright 进行网页自动化测试：

```javascript
// 示例：打开网页并截图
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://example.com');
  await page.screenshot({ path: 'example.png' });
  await browser.close();
})();
```

### 2. 配置 Claude Code MCP
要在 Claude Code 中使用 Playwright MCP，需要配置 MCP 设置：

1. 打开 Claude Code 设置
2. 找到 MCP (Model Context Protocol) 配置
3. 添加 Playwright MCP 服务器

### 3. 测试安装
运行以下命令验证安装：

```bash
npx playwright --version
npx playwright test --help
```

## 常用命令

```bash
# 运行测试
npx playwright test

# 运行测试并显示浏览器
npx playwright test --headed

# 运行特定测试
npx playwright test filename.spec.js

# 调试测试
npx playwright test --debug

# 生成测试报告
npx playwright show-report
```

## 注意事项

- Playwright 已全局安装，可在任何目录使用
- 所有浏览器依赖已安装完成
- 支持无头模式（默认）和有头模式
- 可以用于网页测试、截图、爬虫等任务

安装完成！你现在可以在 Claude Code 中使用 Playwright 进行网页自动化操作。