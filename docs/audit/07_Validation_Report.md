# 07 优化前后测试与验收

## 交互与可访问性

以 `670cbc7` 的本地生产构建作为基线，以当前工作区生产构建作为优化版，本地地址为 http://127.0.0.1:4173/。Windows Edge + Playwright 使用四种视口及 reduced-motion。Firefox 135 与 WebKit 18.4 各测试 1440、768、390，六次均可打开弹窗、Esc 关闭并恢复焦点，样式稳定后溢出均为 0。WebKit 样式稳定前测得 768 和 390 的暂态溢出分别为 616 和 994 px，真机首帧表现仍待复核。

| 指标 | 优化前 | 优化后 |
|---|---:|---:|
| Edge 首页稳定布局溢出，1920 / 1440 / 768 / 390 | 0 / 0 / 36 / 0 px | 0 / 0 / 0 / 0 px |
| 开启弹窗后焦点位于弹窗 | 0/4 | 4/4 |
| Esc 关闭且焦点回到触发按钮 | 0/4 | 4/4 |
| 四视口首页 JS 异常 / 请求失败 | 0 / 0 | 0 / 0 |
| 页脚产品专属规格锚点 | 0/3 | 3/3 |
| Sitemap 项目 | 5，含两个文本索引 | 3 个 HTML |
| 专题可追溯外部来源 | 0 | 2 |
| lint | 配置启动失败 | npx eslint . 通过 |
| npm audit，严重 / 高危 / 总计 | 1 / 7 / 13 | 0 / 7 / 12 |

390×650 英文菜单可进入咨询，滚动后邮件按钮可点击，语言标记为 en，主题和正文为英语并带对应咨询方向。测试验证链接和点击条件，实际发送、微信扫码及电话接通仍需业务验收。优化后 axe-core 对移动首页与弹窗各报告 0 项 violations。自动检测覆盖有限，iOS 或 Android 真机、屏幕阅读器和系统放大仍需补测。参见 [Edge 基线](evidence/before-browser.json)、[Edge 优化后](evidence/after-browser.json)、[axe 和转化用例](evidence/after-axe-and-conversion.json)、[跨浏览器记录](evidence/browser-compatibility.json)。

禁用 JavaScript 后，本地七个正式目标均为 200，首页可读简要规格，知识页与专题可读正文。静态页面 JSON-LD 正常解析；两页 FAQ 各保留三条可见问答。线上七个地址的发布基线见 [HTTP 取证](evidence/production-http.txt)。站点地图、robots 和两个 llms 文本均正常响应。本地结果与搜索索引、实际商品富结果及 AI 外部引用应独立验收。

## Lighthouse 实验室测量

Lighthouse 13.7.0、移动默认模拟、Windows 本地生产预览。以下每列为一次独立测量，脚本阻塞易受环境影响，数值不作节省时长或性能回归的归因。现场 CWV 和 INP 没有可核验数据。

| 指标 | 基线 | 优化后 |
|---|---:|---:|
| Performance | 80 | 77 |
| Accessibility | 89 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |
| FCP | 2.11 s | 2.06 s |
| LCP | 2.11 s | 2.06 s |
| TBT | 545 ms | 735 ms |
| CLS | 0.00082 | 0.00082 |
| Speed Index | 4.71 s | 4.44 s |
| JS gzip | 66.99 kB | 67.15 kB |
| CSS gzip | 7.65 kB | 7.73 kB |

分数显示本轮改善集中在访问与交互。单次性能分数降低 3 分，LCP 变化约 47 ms，建议发布前通过重复测试与低端移动真机确认 Font/Canvas 成本。[基线 Lighthouse JSON](evidence/before-lighthouse.json) · [优化后 Lighthouse JSON](evidence/after-lighthouse.json)

## 截图

| 场景 | 优化前 | 优化后 |
|---|---|---|
| 首页 1920 | [截图](evidence/before-home-1920.png) | [截图](evidence/after-home-1920.png) |
| 首页 1440 | [截图](evidence/before-home-1440.png) | [截图](evidence/after-home-1440.png) |
| 首页 768 | [截图](evidence/before-home-768.png) | [截图](evidence/after-home-768.png) |
| 首页 390 | [截图](evidence/before-home-390.png) | [截图](evidence/after-home-390.png) |
| 产品矩阵 1440 | [线上基线](evidence/before-products-1440.png) | [截图](evidence/after-products-1440.png) |
| 询价 390 | [截图](evidence/before-contact-390.png) | [截图](evidence/after-contact-390.png) |
| 知识中心 390 | [截图](evidence/before-knowledge-390.png) | [截图](evidence/after-knowledge-390.png) |
| 富氢水专题 390 | [截图](evidence/before-article-390.png) | [截图](evidence/after-article-390.png) |

## 发布判断

本地构建、lint、主要交互和静态页面检查通过，可进入发布验收。生产依赖扫描为 0 告警；开发树仍有 7 项高危，涉及 Vite 等工具，版本升级需单独验证。正式发布前应确认原始产品资料和价格有效性、处理或接受开发链告警、复核生产域名与设备、上线后检查主路径和搜索状态。当前未发布。[依赖基线](evidence/dependency-audit.json) · [修复后依赖审计](evidence/dependency-audit-after.json)

## HSPA06 与门店方案追加验收

两个新 HTML 页面在 1920、1440、768、390 四种宽度下，关闭 JavaScript 后均返回 200，八次页面检查横向溢出均为 0。校验规范 URL、面包屑结构化数据、页内锚点及电话链接。单品页另包含 Product 标记。两个邮件链接均通过预填字段检查，未发送真实邮件。首页氢浴产品入口和商务合作入口均通过浏览器走查。此次为增量验收，上方 Lighthouse 表保留上一轮数据。

- [HSPA06 桌面](evidence/hspa06-1440.png) · [HSPA06 移动](evidence/hspa06-390.png)
- [门店方案桌面](evidence/studio-1440.png) · [门店方案移动](evidence/studio-390.png)
- [自动验收结果](evidence/hspa06-and-studio-validation.json)

