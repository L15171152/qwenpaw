# 个人主页静态站点

一个简洁清爽、响应式的个人主页模板。当前所有个人信息均为占位符，可按需替换。

## 本地开发

```bash
npm install
npm run dev
```

默认访问：`http://127.0.0.1:5173/`

## 静态检查

```bash
npm run check
```

检查必要源码/配置文件是否存在，并确认核心栏目包含在页面源码中。

## 构建

```bash
npm run build
```

构建产物输出到 `dist/`。

## 本地预览构建产物

```bash
npm run preview
```

默认访问：`http://127.0.0.1:4173/`

## 页面模块

- 个人介绍
- 技能展示
- 项目经历
- 联系方式

## 免费静态托管部署

已补充 GitHub Pages 与 Cloudflare Pages 部署准备文件。详见 [`DEPLOYMENT.md`](./DEPLOYMENT.md)。

## 说明

本目录仅包含静态站点源码、依赖配置与本地验证说明；未执行任何云资源操作。
