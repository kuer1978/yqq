# Task 004.1｜站长验证与统计配置清单

核对日期为 2026-12-07（America/Halifax）。沿用 Task 004 的两个线上发布基线。本次为核查和配置准备。

## 1. 闭环站长配置

| 平台 | LikeH2 已核实 | Case Research 待配置 |
|---|---|---|
| Google Search Console | 首页 Google 验证 meta 已上线。此次从当前 DNS 解析器查询 `likeh2.com` TXT，未见专用验证记录。现有 URL 前缀或域名属性以及已验证所有者，须在后台核对。 | 以 **`https://kuer1978.github.io/case/`** 添加「网址前缀」属性。在后台生成 HTML meta，待实施时加到 `E:/case/index.html` 的 head。后台若提供文件方式，也可把原文件放在 `E:/case/public/`，核对实际项目验证 URL。 |
| Bing Webmaster Tools | 首页 Bing 验证 meta 已上线。IndexNow 根目录文件 200 且内容匹配，历史推送、Sitemap 提交和所有权需后台核对。 | 先检查是否可从已验证的 GSC 属性导入。手动验证时，以后台认可的项目范围及实际校验地址为准，优先 HTML meta。若平台给出并接受项目路径下的 XML 校验 URL，才将 `BingSiteAuth.xml` 放入 Case 的 `public/`。 |
| 百度搜索资源平台 | 首页百度 meta 已在线，验证文件 200 且内容匹配。账户所有权、站点资格和普通收录记录需后台确认。 | 先在后台尝试添加独立项目 URL，核对平台是否接受 GitHub Pages 子路径。选后台实际提供并能在 Case 项目路径下生效的 meta 或文件方式。若只接受主机根验证，记录错误与资格条件，等站点负责人决定验证范围。 |

两站 Sitemap 已复核为 200，对应 12 和 1 个规范 URL。后台所有权、既有 Sitemap 提交状态、抓取记录和索引量仍待登录核实。Case 项目不能代替主机根控制 robots 或 DNS。  
[Sitemap 提交说明](https://support.google.com/webmasters/answer/7451001) · [Google 所有权验证](https://support.google.com/webmasters/answer/9008080) · [Bing 添加与验证](https://www.bing.com/webmasters/help/add-and-verify-site-12184f8b) · [百度搜索资源平台](https://ziyuan.baidu.com/) · [IndexNow 文档](https://www.indexnow.org/documentation)

**集中操作清单**

1. 站点管理员登录 Google、Bing、百度三家后台，核对 LikeH2 的属性、权限和现有提交。记录属性地址、验证状态、Sitemap 最近读取状态和代表 URL 检查结果。缺少提交记录时，在已验证的对应站点提交 `https://www.likeh2.com/sitemap.xml` 一次。
2. 在同一轮后台操作中，生成 Case 可用的 Google、Bing、百度验证 meta 或验证原件。集中提供三家的可用标签/文件或平台拒绝信息，供一次本地实施和获批发布。验证码只需官方提供的站点验证材料，账户登录在原后台完成。
3. 验证材料上线后，以后台「验证通过」确认所有权，再提交 `https://kuer1978.github.io/case/sitemap.xml`。之后检查平台能否读取列出的主页。个案哈希地址为客户端定位，Sitemap 保持此项目的主页入口。
4. 同批确认已有统计账户、访问范围、选择的工具、收集授权与保留期限。只有已确认的统计工具才进入正式部署。

## 2. 统计方案与推荐

| 候选 | 适用性与取舍 |
|---|---|
| **Umami Cloud Hobby** | 免费档限 1 个网站、每月最多 10 万事件。支持自定义事件与关闭自动采集，托管维护低。网络可达性与实际请求载荷需在大陆及海外分别验证；免费单站限制使其适合单站试点。[价格](https://umami.is/pricing) · [跟踪配置](https://docs.umami.is/docs/tracker-configuration) |
| **百度统计站长版** | 免费基础统计及 `_trackEvent`，适合优先在中国大陆真实网络试测。海外及微信内浏览器的采集成功率、自动 URL 采集和账号存量需单独查验。涉及 Cookie、访客设备与请求日志，需确认处理范围。高级分析云另核资格。[站长版说明](https://tongji.baidu.com/web/help/article?id=362&type=0) · [事件 API](https://tongji.baidu.com/web/help/article?id=236&type=0) · [隐私政策](https://tm.baidu.com/web/help/article?id=330&type=0) |
| **GA4 标准版** | 可做自定义事件和漏斗，适合已有 Google 统计属性且主要流量能稳定连通采集端的场景。大陆网络对 Google 服务存在可达性风险，无法用海外样本推断覆盖率。增强衡量和广告功能需逐项审查，避免自动发送敏感页面路径或检索词。[增强衡量](https://support.google.com/analytics/answer/9216061) · [数据保护](https://support.google.com/analytics/answer/6004245) |
| **Cloudflare Web Analytics** | 可用免费基础访问和性能衡量，可覆盖多个站点。官方文档目前列明不支持自定义事件，因此无法单独完成联系、演示和案例交互统计。采集端点各地区仍需实测。[概览](https://developers.cloudflare.com/web-analytics/) · [常见问题](https://developers.cloudflare.com/web-analytics/faq/) |

**建议先用一个供应商试点 LikeH2。** 优先验证 Umami Cloud Hobby 的访问和载荷；如果中国大陆采集端不稳定，则试验百度统计站长版，只有已有 GA4 属性且覆盖通过才把 GA4 作为替代。在中国大陆至少两个常用网络及海外代表网络，用桌面、手机和微信内浏览器抽样。分别测页面、统计脚本与采集端点，观察每个测试动作是否只产生一次预期事件，并比较接入前后请求与首屏。当前没有大陆采集实测，候选工具之间没有实测覆盖率排名。

**Case Research 先保留无统计脚本的现状。** 两站可使用同一事件字典，Case 第二阶段须先确认统计配额与隐私方案，落实独立站点范围和仅手动发送粗粒度事件。审查 SDK 的默认 URL、来源、哈希、检索、会话关联及增强功能。统计载荷中排除查询词、疾病或症状、个案编号、完整 URL、联系方式和用户标识。关停自动搜索、广告、会话回放及任何无法核实的数据收集。用户授权范围按站点和适用地区确认。没有区分两个站点或安全发送必要事件的免费条件时，先保持 LikeH2 单站试点。

## 3. 最小事件契约

站点参数采用枚举，例如 `site`、`locale`、`page_group`、`entry`；产品只使用已批准的公共型号枚举。一次操作只记一个事件。供应商允许的自定义参数使用白名单。

| 事件 | 触发时点及数据口径 |
|---|---|
| `product_view` | HSPA06 双语产品详情页实际显示，每次有效页面访问一次。以 `product`、`locale` 区分；React 产品标签切换另作入口行为。 |
| `inquiry_click` | 购买、租赁或商业合作 CTA 被用户激活。枚举 `purpose=purchase/rental/partnership`，可加 `channel=email/phone/internal`；从产品页到门店页的业务入口记意向点击。 |
| `demo_request_click` | 用户激活门店邮件或其他实际联系入口。进入页面演示区仅计导航。 |
| `contact_click` | 仅针对未被前两类计数的通用联系入口，按电话、邮件、微信等渠道枚举。二维码若仅静态展示，可测咨询面板打开或独立微信入口点击，扫码结果由商务核对。 |
| `case_search` | Case 用户检索停顿并形成结果后记一次。只记录动作类型，可匿名汇总；逐键和输入内容均不进入采集。 |
| `case_detail_view` | Case 详情面板实际打开后按面板生命周期计数，使用统一页面分组。直接深链与站内打开可用低基数枚举区分，采集不含个案编号。 |
| `cross_site_click` | 用户激活双站链接时记一次，使用 `direction=likeh2_to_case/case_to_likeh2` 与固定入口位置。保持两个站点数据范围独立。 |

链接点击只代表入口行为。意向指标包括购买、租赁、商业合作与演示相应点击；商务端以收到且可联系、有明确需求、去重后的线索为有效线索，单独登记。交付或成交再由业务确认。验证时用浏览器网络检查和后台实时或调试视图比对计数；接入后将测试量与运营量分开。

## 4. 继续监测

沿用 12 月 7 日发布基线。第 7、14、28 天对应 **12 月 14 日、12 月 21 日、2027 年 1 月 4 日**（America/Halifax）。每次核对 Sitemap 最近读取、主页及代表 URL 抓取/索引状态和关键转化路径，记录后台证据。每月按 [SEO/GEO 问题集](12_Search_Monitoring.md) 固定环境复测，保留来源与误引记录。本轮仅更新运营配置准备文档。

