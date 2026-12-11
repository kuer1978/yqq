# LikeH2 网站 Agent 交接

## 查阅与操作

开始工作前先读取本文件和相关任务资料，运行 `git status -sb`、`git log -5 --oneline`、`git diff`，并重新读取涉及的工作区文件。源代码在 `master`。上一轮有已发布但尚未提交到源分支的工作区改动。确认构建产物和线上版本时，以 GitHub Pages 的提交和实测为准。

- 线上：[www.likeh2.com](https://www.likeh2.com/)。2026-12-07 发布基线为 `gh-pages` 的 `19ee86b2455cefa9541d02ca2d832fcfebc99660`。
- 关联独立项目在 `E:/case`，源分支 `main`。Case Research 线上入口为 `https://kuer1978.github.io/case/`。
- Task 004 处于运营验证阶段。优先核对数据、复现证据与维护交接，确认明确缺陷后才修改页面。
- 在项目根目录运行 `npx eslint .`、`npm run build`。本地预览可用 `npm run preview -- --host 127.0.0.1 --port 4173 --strictPort`。发布用 `gh-pages` 工作流，按用户明确授权执行。直接修改 `dist/` 会被下次构建覆盖。

## 内容与发布边界

- 保留 CNAME、百度验证文件、IndexNow 根目录文件、三家平台的验证标签，以及 JSON-LD、robots、Sitemap、llms 和可在禁用 JavaScript 时读取的知识中心。
- HSPA06 网站官方零售价为 ¥9,800。折扣、租期、押金、赠品、B 端和渠道条件由客户咨询，完整价格资料保留在内部企业知识库。水素生活可公开现行零售参考价。核对范围覆盖 HTML、元数据、结构化数据、公开索引和 JS 包。
- 现行公开规格以企业知识库已确认字段为准。科学文献和历史案例标明证据类型，产品页只使用能追溯的资料。获批后方可新增医学稿件及真实案例。
- 官网与 Case Research 分别维护 canonical、sitemap 和独立 `WebSite` ID。Case Research 深链限已核对的非个人记录。
- [运营基线与周检](docs/audit/11_Operations_Baseline.md) · [搜索和 GEO 问题集](docs/audit/12_Search_Monitoring.md) · [知识内容维护](docs/audit/10_Knowledge_Centre.md) · [产品图片原图映射](docs/audit/09_Product_Image_Update.md)。


## Task 004.2 域名迁移准备

- 目标 Case Research URL 为 https://case.likeh2.com/，历史 URL 为 https://kuer1978.github.io/case/。截至 2026-12-07 公网 DNS 返回 NXDOMAIN。Case Pages 仍从 gh-pages 根目录发布，尚无自定义域名。生产提交维持本交接上方基线。
- 两站工作区已准备迁移候选。先在 GitHub 账户 Pages 验证所有权。与 DNS 管理员安排同一切换窗口，在 Case 仓库绑定后立即新增 case CNAME 指向 kuer1978.github.io，TTL 默认。不要单独部署含 CNAME 的 Case 构建，也不要先发布 LikeH2 候选链接。
- Case 新域 HTTPS 可用后检查旧首页、无尾斜线、查询参数和实际浏览器的案例 hash，再发布 LikeH2。若历史入口或 HTTPS 异常，撤回 Case 专属域名绑定，移除发布分支 CNAME，核实旧入口恢复，并处理该子域的 DNS。保留主站及 GitHub 根站原有配置。
- 公布过的案例深链使用根页面 hash。分类当前是前端筛选状态，没有独立可索引 URL。暂不把个案新增为静态公开页。未实测的历史二维码原址需从渠道样本核对。
- Case 新站 Day 0、3、7、14、28 以及每月复查从实际切换成功日计。LikeH2 继续原周期。待用户提供搜索平台验证材料和后台状态。
- 切换窗口更新：2026-12-07 已按用户授权绑定 Case Research 自定义域名 case.likeh2.com。GitHub 确认域名受已验证账户保护，绑定提交为 90bc76ae888c44b7e73ebf5f15f78cac2ae122e0。旧站返回 301，新域目标保留测试查询参数。新网 CNAME 仍待公网生效，证书与案例锚点跨域跳转待验收。应用迁移候选待发布。
- 新网已生效：case CNAME 指向 kuer1978.github.io，公网 TTL 600 秒。Case 应用构建 05ee5ac94133e8b9b36a1e7b1164c919c487e92e 已在线，HTTP 首页、robots 与 Sitemap 返回 200。旧链接实测一跳保留查询参数，仍落在 HTTP。GitHub DNS health 有效且具备 HTTPS 签发条件，证书尚未出现，LikeH2 保持当前发布版。待新域 HTTPS、强制跳转、桌面和移动端案例锚点全通过后发布主站链接。Case 搜索 Day 0 从 HTTPS 验收起算。
- 2026-12-09 发布更新：已上线《重新认识氢分子》第一集科普短片（`public/videos/rethinking-hydrogen-ep01.{mp4,webp,vtt}`、首页 `#hydrogen-series` 展映区及中英双语知识页 `public/knowledge/rethinking-hydrogen-ep01{,-en}.html`）。实测 `https://case.likeh2.com/` TLS 证书仍返回 `SEC_E_WRONG_PRINCIPAL`，故本次发布按上述边界继续将主站 10 处 Case Research 外链保留在 `https://kuer1978.github.io/case/`，待 `https://case.likeh2.com/` 证书签发并通过验收后再统一切换。
- 2026-12-11 Task 004.2 HTTPS 切换完成：已通过 GitHub Pages API 解除 `case.likeh2.com` 证书卡壳并签发 Let's Encrypt 证书（`approved`，有效期至 `2027-03-11`），开启 `https_enforced=true`。实测 `https://case.likeh2.com/`、`robots.txt`、`sitemap.xml` 均返回 `200 OK`，`http://case.likeh2.com/` 与 `https://kuer1978.github.io/case/?from=legacy` 均 301 跳转至 `https://case.likeh2.com/` 并保留查询参数。经用户授权，主站全部 14 处 Case Research 外链已统一切换至 `https://case.likeh2.com/` 并发布上线（同时同步上线 `research-contributions{,-en}.html` 科研档案及 `Yearn Spring Suisoseikatsu` 英文实体消歧）。Case 搜索 Day 0 从 2026-12-11 起算。