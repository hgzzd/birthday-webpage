# 黄金时代 - 21岁生日网页

人生的特殊时刻，总要留下记忆深刻的锚点，也是送给自己的礼物。

该项目是基于多模型协作的 Web 快速开发。前端采用 Gemini 3.0 Pro 生成，后端业务逻辑由 Codex 驱动

这是一个为 21 岁生日制作的纪念网页项目，包含：
- 前端展示页面（React + Vite）
- 留言板后端接口（Node.js + Express + SQLite）

线上部署通常由 Nginx 提供静态页面，并将 `/api/` 反向代理到本地 `4000` 端口的留言接口。

## 项目结构

```text
21/
├── App.tsx                    # 前端主页面
├── index.tsx                  # 前端入口
├── components/                # 页面组件
├── services/guestbookService.ts
├── server/index.js            # 留言 API 服务
├── server/guestbook.db*       # 运行时数据库文件（非源码）
├── index.html                 # Vite HTML 模板
├── vite.config.ts
├── tsconfig.json
├── package.json
└── dist/                      # 前端构建产物（非源码）
```

## 环境要求

- Node.js 18+
- npm 9+

## 本地开发

1. 安装依赖

```bash
npm install
```

2. 启动前端开发服务

```bash
npm run dev
```

默认会启动 Vite 本地开发服务器。

## 构建前端

```bash
npm run build
```

构建结果输出到 `dist/`。

## 启动留言 API

```bash
npm run server
```

默认监听端口：
- `4000`

主要接口：
- `GET /api/messages` 获取留言列表
- `POST /api/messages` 新增留言

## 部署说明（简版）

- 前端静态文件：部署 `dist/` 到站点根目录（或由 Nginx 指向此目录）
- 后端接口：运行 `server/index.js`，并确保 Nginx 将 `/api/` 转发到 `127.0.0.1:4000`
