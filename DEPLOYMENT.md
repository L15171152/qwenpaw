# 免费静态托管部署说明

本项目是 Vite + React 静态站点，构建命令为 `npm run build`，构建产物目录为 `dist/`。本文仅说明 GitHub Pages 与 Cloudflare Pages 的免费托管准备步骤；不包含任何需要登录授权的远程发布操作。

## 通用本地验证

```bash
npm install
npm run check
npm run build
npm run preview
```

构建完成后静态文件位于 `dist/`。

## GitHub Pages 部署方式

推荐使用 GitHub Actions 从仓库源码自动构建并发布到 GitHub Pages。

1. 用户在 GitHub 创建仓库，例如：`<github-username>/<repository-name>`。
2. 将本目录内容提交到该仓库默认分支（通常为 `main`）。
3. 在 GitHub 仓库页面进入 `Settings` -> `Pages`。
4. 在 `Build and deployment` 中选择 `Source: GitHub Actions`。
5. 仓库已包含 `.github/workflows/github-pages.yml`，推送到 `main` 后会自动执行：安装依赖、运行静态检查、构建 `dist/`、发布 Pages。

访问地址：

- 普通项目页：`https://<github-username>.github.io/<repository-name>/`
- 如果仓库名为 `<github-username>.github.io`，则为用户/组织站点：`https://<github-username>.github.io/`

说明：`vite.config.js` 中的 `base` 支持通过 GitHub Actions 自动注入 `BASE_PATH`，项目页会使用 `/<repository-name>/`，用户/组织站点会使用 `/`。

## Cloudflare Pages 部署方式

推荐在 Cloudflare Pages 连接 GitHub 仓库自动部署。

1. 用户登录 Cloudflare Dashboard。
2. 进入 `Workers & Pages` -> `Create application` -> `Pages` -> `Connect to Git`。
3. 授权并选择上述 GitHub 仓库。
4. Framework preset 可选择 `Vite`，或手动填写：
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`（如果仓库根目录就是本项目）
   - Node.js version: `20`（可在 Cloudflare Pages 环境变量中设置 `NODE_VERSION=20`）
5. 保存并触发首次部署。

访问地址：

- Cloudflare Pages 默认域名：`https://<project-name>.pages.dev/`
- 如绑定自定义域名，则访问用户在 Cloudflare Pages 中配置的域名。

项目已包含 `public/_headers` 与 `public/_redirects`，构建时会复制到 `dist/`，供 Cloudflare Pages 应用基础安全响应头与 SPA fallback。

## 用户需要自行提供/完成的信息

- GitHub 账号、仓库名、仓库可见性与默认分支。
- 将本地项目提交并推送到 GitHub 仓库的权限。
- 是否使用 GitHub Pages 项目页或用户/组织站点，决定最终访问 URL。
- Cloudflare 账号。
- Cloudflare Pages 项目名。
- Cloudflare 对 GitHub 仓库的授权。
- 如需自定义域名：域名所有权、DNS 配置权限，以及要绑定的域名。
