# Pro Alone

基于 **Next.js App Router**、**React TSX**、**Tailwind CSS** 与 **PWA** 的渐进式 Web 应用。

## 技术栈

- Next.js 15（App Router）
- React 19 + TypeScript
- Tailwind CSS 4
- `@ducanh2912/next-pwa`（Service Worker 与离线缓存）

## 快速开始

```bash
npm install
npm run dev
```

浏览器访问 [http://localhost:3000](http://localhost:3000)。

## 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（Turbopack） |
| `npm run build` | 生产构建（自动生成 PWA Service Worker） |
| `npm run start` | 启动生产服务器 |
| `npm run lint` | 运行 ESLint |

## PWA 说明

- 开发模式下 PWA 默认关闭，避免缓存干扰调试
- 执行 `npm run build && npm run start` 后可在浏览器中安装应用
- 配置文件：`public/manifest.json`、`next.config.ts`

## 项目结构

```
app/
  layout.tsx    # 根布局与 PWA metadata
  page.tsx      # 首页
  globals.css   # Tailwind CSS 全局样式
public/
  manifest.json # Web App Manifest
  icons/        # PWA 图标
```
