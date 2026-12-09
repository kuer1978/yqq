# Task 004｜双站线上运营基线

基线日期为 **2026-12-07（America/Halifax）**。运营验证以发布分支和线上实际响应为准。源分支当前工作区包含已发布但未写入源分支提交的改动，交接前需查看工作区差异。

| 站点 | 正式入口 | 发布基线 `gh-pages` | 实测加载的入口脚本 |
|---|---|---|---|
| LikeH2 | [官方门户](https://www.likeh2.com/) | `19ee86b2455cefa9541d02ca2d832fcfebc99660` | `index-DIn8EwWc.js` |
| Case Research | [案例检索](https://kuer1978.github.io/case/) | `9ea8fad462e1383800612314776d9aa8872e48f8` | `index-JDnyCHSd.js` |

## 站长配置与索引条件

| 项目 | LikeH2 | Case Research |
|---|---|---|
| Google Search Console | 首页存在 Google 验证 meta。后台所有权、已提交 Sitemap 和索引状态待核。 | 首页未见 Google 验证 meta。URL 前缀属性、现有替代验证或所有权待核。 |
| Bing Webmaster Tools | 首页存在 Bing 验证 meta；IndexNow 根目录文件 200，内容与文件名相符。历史通知、Bing 验证及 Sitemap 提交待核。 | 首页未见 Bing 验证 meta。站点属性、历史提交与所有权待核。 |
| 百度搜索资源平台 | 首页存在百度验证 meta，百度验证文件可读且内容匹配。平台所有权与提交状态待核。 | 首页未见百度验证 meta，项目公开目录未见百度验证文件。属性及平台能否添加这一项目路径待核。 |
| Sitemap | `/sitemap.xml` 返回 200，含 12 个 URL，robots 声明该地址。 | `/case/sitemap.xml` 返回 200，含独立项目主页 1 个 URL。 |
| 索引技术条件 | 12/12 返回 200，自指 canonical，未见 noindex。JSON-LD 均可解析。 | 主页返回 200，自指 canonical，未见 noindex，WebSite/Book JSON-LD 可解析。案例详情为客户端哈希路由，正文检索需 JavaScript。 |
| robots 与抓取 | 根 robots 为 200：通配符、Googlebot、Bingbot、Baiduspider、OAI-SearchBot 和 GPTBot 均允许。 | 主机根 `/robots.txt` 与项目路径下的 robots 抽查均为 404。robots 按主机根地址生效；Google 对 404 按无 robots 约束处理。 |
| 流量统计 | 首页与实测入口没有发现 GA/GTM、百度统计等已加载标签或可识别采集请求。 | 公开首页和跳转抽查未发现已加载标签或可识别采集请求。 |

两站首页分别以 Googlebot、bingbot、Baiduspider、OAI-SearchBot、GPTBot 用户代理模拟请求，10/10 返回 200。该操作验证 HTTP 可达性。真实爬虫访问与索引需由实际日志或站长后台核实。OAI-SearchBot 的搜索用途和 GPTBot 的训练用途分别管理，当前仅记录公开配置。[Google robots.txt 说明](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt) · [OpenAI 爬虫文档](https://developers.openai.com/api/docs/bots)

账户层面的所有权、Sitemap 提交和统计属性仍待确认。直接使用三家站长平台的现有后台最省事，优先查只读状态和原有提交历史。LikeH2 可核对已有域名属性或 `https://www.likeh2.com/` URL 前缀；Case 使用 `https://kuer1978.github.io/case/` 对应范围，按各平台支持的属性和验证方式操作。若后台已有提交，记录读取时间和状态。缺少提交记录时由站点管理员提交对应 Sitemap 一次并记录结果。任务期间未发出 Sitemap 或 IndexNow 通知。[Google Sitemaps 报告](https://support.google.com/webmasters/answer/7451001) · [Bing Sitemaps](https://www.bing.com/webmasters/help/Sitemaps-3b5cf6ed) · [百度搜索资源平台](https://ziyuan.baidu.com/) · [IndexNow 文档](https://www.indexnow.org/documentation)

## 咨询与跨站统计

测试打开了水素生活咨询弹窗，触发 HSPA06 购买、租赁和门店演示的邮件链接，并完成 LikeH2 与 Case 的双向跳转。测试阻止了本机邮件程序打开。跨站两向都收到来源域名级浏览器 referrer，当前采样未观察到事件采集请求。后台访客、事件和成交数据均处于未知状态。详见 [线上检查原始记录](task-004-evidence/online.json)。

建议先确认现有统计账户和数据收集范围，再在明确授权的后续任务中配置最小事件。LikeH2 可使用现有免费数据流或已有统计工具。事件只带站点、页面类型、语言、入口和渠道这类枚举参数。

| 事件候选 | 采集时点 | 指标定义 |
|---|---|---|
| `consult_open` | 打开官网咨询对话框 | 对话框打开次数。 |
| `contact_click` | 用户激活购买、租赁或电话入口 | 按产品与渠道记一次意向，排除自动化测试。 |
| `demo_click` | 用户激活演示联系入口 | 请求意向，演示安排和有效线索由商务端另核。 |
| `partner_site_click` | 官网或 Case 资源入口导航 | 用方向和入口枚举记录点击。接收站访问可单独与来源域对照。 |

Case 保留独立站点语义。配置任何测量前先审查自动页浏览、URL 参数和自由搜索词的采集。个案编号、疾病、症状、用户检索词、邮箱、邮件参数、真实联系人和临床资料均排除。若工具无法在发送前排除这些字段，Case 暂维持不接第三方统计。待接入后用浏览器网络请求和统计平台调试视图验证每次测试动作只发一条预期事件，实际商务接收和演示确认独立登记。[GA4 增强型衡量文档](https://support.google.com/analytics/answer/9216061)

## 首轮搜索与 GEO 观测

- Google 和 Bing 的公开结果页抽样遇到连接关闭或超时。百度两条样本进入安全验证。三家 Q01/Q02 因此记为「不可观察」。
- OpenAI 网页检索抽样 Q03–Q05 的返回候选中未观察到目标站链接。这项记录限于当次网页检索。公开 HTTP 获取和结构化数据测试不能衡量能否被实际联网回答引用。
- 尚未取得可核验的生成式回答与来源卡。平台收录量、点击、AI 引用、转化数量留空。记录维度与后续测试题见 [问题集及模板](12_Search_Monitoring.md)。

## 轻量运营节奏

- **每次发布后**，登记两个发布提交、构建包入口和时间；查首页、Sitemap、robots、关键内容、双向导航与已选深链。如果 HTTP 出错、canonical 指向变更或出现 noindex，先复现并核对最近发布。
- **发布后第 7、14、28 天**，以固定 Q01–Q07 重测公开搜索。有后台访问时逐平台核对 Sitemap 读取、索引报告和代表性页面的 URL 检查。重复两次确认的异常注明证据、责任人和处理时间。
- **每周**，在同地区、语言和设备复测咨询、门店演示与双向跳转。有统计数据后登记曝光、点击和事件；可对照商务记录区分发起意向与实际线索。
- **每月**，在同一可用的联网模型上跑 G01–G08。记录直接引用、来源是否支持陈述，以及误引或医疗功效外推。和上月同条件样本比较。新增或更新页面以内容质量和反馈为依据。

| 周次 / Halifax 日期 | 站点 / 发布号 | HTTP / 抓取异常 | 平台 / Sitemap / 代表 URL | 展示 / 点击 | 咨询 / 演示 / 跨站点击 | 有效线索 | GEO 样本 / 引用 | 证据与责任人 |
|---|---|---|---|---|---|---|---|---|
| 起始周 | 两站 | Sitemap 和首页均在线 | 后台待核 | 待取得 | 样本未见采集 | 待取得 | 实际生成式引用待测 | 首轮运营基线 |

交接文档位于两个仓库根目录的 `AGENTS.md`。此次只更新运营文档、测试证据与交接说明。


案例深链复核：通过新的 HTTPS 请求确认线上科研页仍指向 `#HYD-K0001`、技术页仍指向 `#HYD-K0008`。本轮浏览器打开这两条记录时遇到连接中断，未将其计作本轮详情打开成功；发布验收时，两条记录均已在相同入口包下通过桌面与移动端测试。
