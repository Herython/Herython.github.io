# Herython — A Digital Home

一个不依赖私人服务器的个人数字空间。工程、实验室、世界、手记、当下、关于。

## 本地运行

需要 Node.js 18+，无需安装 npm 依赖。

```powershell
node build.mjs
node test.mjs
node preview.mjs
```

打开 http://127.0.0.1:4173/ 。注意：网站采用真实子目录路由，请通过本地 HTTP 预览而非双击 HTML 文件。

## 内容维护

- `src/content.mjs`：栏目、技术文章、城市探索索引。
- `build.mjs`：HTML 模板、静态页面和栏目布局。
- `src/site.css`：响应式视觉系统及深浅色主题。
- `src/site.js`：交互实验、地图坐标示意、首页地球视觉。
- `docs/`：生成的完整可发布网站，应与源码共同提交。

编辑后运行 `npm run build` 和 `npm test`。不需要服务器端、不使用数据库、无需第三方 CDN。页面语言为中文，英文用于视觉标题。

初始技术内容是公开基础知识的示例；手记是编辑草稿；城市索引不代表本人旅行记录。发布前由站点所有者确认这些内容并替换为个人真实记录。未包含单位、私人联系方式、可识别的工作数据或私人照片。

## GitHub Pages 发布

在原仓库创建并验证归档分支 **archive/navigation**（基于 `new`），保留原 `blog` 分支。不要删除旧分支，不要强制推送。

实际迁移时应先克隆原仓库，然后基于其 `new` 创建 `master`，这样原本的历史不会丢失（当前预览代码目录不是原仓库的克隆）。

1. 在原仓库确认 `master` 尚不存在、`new` 指向待归档的导航版。
2. 创建并推送 `archive/navigation`，检查远程分支与 `new` 的提交相同。
3. 基于 `new` 创建本地 `master`，在该分支上移除旧导航的跟踪文件，并复制本项目的源码、`docs/`、脚本和 README（不要复制任何 .git 目录）。
4. 在新分支重新构建、执行测试、检视 git diff，然后提交、推送 `master`。
5. GitHub 仓库 Settings → Default branch 设为 `master`。Settings → Pages 选择 Deploy from a branch，分支 `master`，文件夹 `/docs`。确认当前 Pages 没有通过别的工作流部署旧内容；如有，先更新或禁用对应旧工作流。
6. 在 GitHub Pages 显示部署成功后，访问 https://herython.github.io/ 并验证子页面及实验室。

保留 `new` 和 `blog`，随时可以回滚部署源到原分支。无需 GitHub Actions 构建，因为 `docs/` 已提交可直接托管的静态产物。

## 测试范围

本地自动化测试验证 HTML 内部资源、页面锚点、子网边界（/0、/24、/31、/32 及非法地址）、所有权状态转移和主题切换。上线前还应实际打开浏览器检查桌面/移动端布局。
