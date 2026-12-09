# 01 项目现状与技术基线

审计日期为 2026-12-07（America/Halifax）。起点为 master / origin/master 本地跟踪位置 `670cbc7`，工作区已有未跟踪文件 `更新代码.txt`。审计保留该文件。仓库远端为 `kuer1978/yqq`。仓库清单、README、说明、历史提交和公开事实镜像均已核对。仓库没有找到 AGENTS.md 或独立的 Antigravity 交接包。提交 `be60e27`、`d070b7d`、`9c7687a`、`670cbc7` 构成本次主要历史依据。企业原始事实底稿、签章价格表、报告和认证原件未随仓库交付。

| 项目 | 基线 |
|---|---|
| 运行 | Node 24.14.0、npm 11.11.0；React 18.3.1、Vite 5.4.21、Tailwind CSS 3、Lucide |
| 页面 | React 首页长页，产品通过标签切换；知识中心和铝箔袋专题为独立静态 HTML |
| 事实 | 中文与英文 React 文案集中在 src/data/siteContent.js；HTML、Schema、llms 文档仍分别维护 |
| 静态资源 | public 中的产品、编辑摄影、二维码、站点地图、爬虫规则和搜索站长验证文件；部署会复制未加载的原图 |
| 外部依赖 | Google Fonts、GitHub Pages、用户本机邮件客户端、电话及微信；未发现站内表单提交后端 |
| 构建与部署 | npm run build 输出 dist；npm run preview 本地预览；npm run deploy 通过 gh-pages 发布。仓库 CNAME 和线上 GitHub 响应头相符 |
| 线上比对 | www 首页与 6 个核心静态 URL 均 HTTP 200，6 个静态文件与基线散列一致，首页引用同名基线 JS；裸域最终到 HTTPS www，GitHub Pages 旧入口测试最终到 HTTP www，重定向链仍应复核 |
| 工具 | Playwright 1.51.1 + 系统 Edge、Lighthouse 13.7.0、axe-core、npm audit、curl；临时测试依赖单独安装 |

基线包体为 JS 201.52 kB（gzip 66.99 kB）、CSS 42.29 kB（gzip 7.65 kB）。两张未见于当前运行页面的公开大图 `hydrogenbath.png`、`gold.png` 合计 13,979,129 字节，属于发布体积。首屏 WebP 约 135 kB。线上响应记录见 [HTTP 取证](evidence/production-http.txt)。
