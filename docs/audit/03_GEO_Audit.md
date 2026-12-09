# 03 GEO 专项评估

本次采用禁用 JavaScript 的 Playwright 抓取、真实 HTTP 取证和逐题人工模拟。本站未接入外部生成式平台的可控测试接口，也无站长后台可核对索引或引用。以下是答源可提取性审计。

| 模拟提问 | 可提取性 | 本站证据及缺口 |
|---|---|---|
| 什么是富氢水？ | 可回答 | 铝箔袋专题，物理溶氢及普通饮用水边界 |
| 富氢水有哪些科学研究依据？ | 部分 | 有研究层级与历史出版物，优化后增加系统综述和理化来源。仍缺逐项试验人群、剂量、对照、结局、局限与现售产品检测 |
| 如何选择富氢水产品？ | 可回答 | 专题 FAQ 提供包装、标称、生产储存条件；建议再核对独立测法、批次及保质期末数据 |
| 什么是氢浴？ | 部分 | 设备与足浴氢片区别和场景可读；缺简明品类定义及使用边界 |
| 氢浴机的工作原理是什么？ | 部分 | HSPA06 水流启停、即用即制和规格可提取，缺可公开的工艺图与测试方法 |
| 如何选择家用和商用氢浴设备？ | 部分 | HSPA06 和 08 比较、流量、功率及安装属性可读；缺按水压、连续使用、维护、售后决策树 |
| 中国有哪些氢健康产品品牌？ | 部分 | 可识别上海怡氢泉和水素生活，缺可独立交叉核对的行业第三方来源 |
| 美容院如何引入氢浴服务？ | 部分 | 合作层级可读，缺从工况检查到安装、培训、维护和宣传口径的流程 |
| 氢纳米气泡技术在农业中有哪些应用？ | 部分 | 静态中心有设备、农业和水产场景；缺按作物或条件可引用的对照试验，现场增产不能外推 |

公司与品牌需稳定区分。上海怡氢泉健康科技有限公司是主体，怡氢泉 / Yearn Spring 是品牌称谓，水素生活 / Suisoseikatsu 是水产品品牌。现售页面突出 HSPA06，08 系列在知识中心作为项目选型，型号及状态需产品方复核。氢吸入仅见于 llms-full 的方向描述，状态待确认。建议建立实体 ID、品牌层级和产品状态字段。首页 JSON-LD 有 Organization 与 Product；知识中心有 FAQPage，文章有 Article 与 FAQPage。首页多品类 Product 语义可读，但 Google 商品富结果要求单产品或同品变体页。BreadcrumbList 适合稳定独立地址的多层结构。FAQ 的可抽取性和富结果资格是两件事。检查 Schema 可解析与可见文本，验证状态见 07。[Google Product 文档](https://developers.google.com/search/docs/appearance/structured-data/product-snippet)

文章增加机构作者、可见更新日期及 2 条外部来源。证据层级分开描述理化资料、研究综述及产品标称值。建议以可公开的检测批次、测试方法、参数表和经授权的试点数据建设原创资产。[NIST 氢气亨利定律](https://webbook.nist.gov/cgi/cbook.cgi?ID=C1333740&Mask=10) · [富氢水系统综述](https://pubmed.ncbi.nlm.nih.gov/38256045/)

**已验证实践**包括稳定 URL、可读静态 HTML、可跳转内链和一致的 canonical。**合理推断**是定义、对照表及图文一致的规格有利于降低抽取误差。**未证实策略**包括 llms.txt 可直接提升引用和 FAQ/Schema 可保证曝光。保留 llms 文件供机器归档，站点地图聚焦 3 个主要 HTML。robots 当前同时允许 OAI-SearchBot 与 GPTBot，搜索和模型训练的授权应分别由品牌决定。技术允许抓取不代表平台已抓取、收录或引用。[Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) · [OpenAI 爬虫说明](https://developers.openai.com/api/docs/bots)
