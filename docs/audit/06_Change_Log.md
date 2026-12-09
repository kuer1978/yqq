# 06 实际修改记录

| 文件 | 修改及依据 |
|---|---|
| index.html | 放开缩放限制，favicon 指向既有 SVG，Open Graph 图片和 URL 使用绝对规范地址，首页元信息聚焦已呈现的 HSPA06 |
| src/App.jsx | 引入原生咨询对话框与滚动上限；标记标题、处理返回焦点、底部说明与弹窗标签颜色调整；增加首页 main 地标、菜单展开状态、语言同步；国际电话 URI 与英文邮件主题；平板页脚双列 |
| src/data/siteContent.js | 三个产品页脚链接指向对应的静态规格行；中英理化文案补充分压条件，删除缺直接来源的跨国安全概括 |
| public/knowledge/index.html | 增加产品锚点，修订相同理化表述 |
| public/knowledge/hydrogen-water-foil-pouch.html | 修订分压与安全表述；显示机构作者、更新日期、NIST 与人体综述出处 |
| public/llms-full.txt | 同步理化条件 |
| public/sitemap.xml | 聚焦三页 HTML，更新这三页的实质变更日期；llms 文件继续可直接访问 |
| eslint.config.js | 按已安装的 react-hooks 插件配置格式注册插件和规则，恢复 lint |
| docs/audit/ | 七份报告及浏览器、线上 HTTP、依赖和测量证据 |

变更依据、影响和验收结果参见 [完整审计](02_Website_Audit.md) 与 [验证](07_Validation_Report.md)。本地改动未发布。

开发链锁定文件中的 cross-spawn 从 7.0.6 升至 7.1.2，npm audit 严重告警由 1 降至 0。知识中心和专题 FAQ 标记同步为页面可见的问答内容。

经确认后新增 HSPA06 单品页和美业与康养门店方案页。同步首页、知识中心、sitemap 和 llms.txt 内链；两个页面提供对应的电话及预填邮件入口。
