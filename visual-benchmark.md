# 本次网站视觉升级：GitHub 原榜与对标

检索日：2026-12-13（Asia/Shanghai）。目标领域：面向网页的交互式数据可视化。查询：`topic:data-visualization language:JavaScript`；范围：GitHub 仓库；排序：Stars 降序；返回总数 5,930，以下保留前 20 个。原榜入口：https://github.com/search?q=topic%3Adata-visualization+language%3AJavaScript&type=repositories&s=stars&o=desc 。这是该查询和语言/话题限定下的热度快照，不是“全球前 20 可视化质量”。许多仓库只是候选库，不适合本次没有真实定量数据的服务体验图。

| 排名 | 仓库 | Stars | 与本次任务的适用性 |
|---|---|---:|---|
| 1 | [plotly/plotly.js](https://github.com/plotly/plotly.js) | 18,409 | 可交互图表；仅在有真实量化数据时参考，勿制造虚构数据图 |
| 2 | [apexcharts/apexcharts.js](https://github.com/apexcharts/apexcharts.js) | 15,200 | 响应式图表，不是服务蓝图本身 |
| 3 | [leeoniya/uPlot](https://github.com/leeoniya/uPlot) | 10,718 | 时间序列高效图表，当前无真实时间数据 |
| 4 | [c3js/c3](https://github.com/c3js/c3) | 9,349 | 可复用 D3 图表，适合可验证的数值而非虚构趋势 |
| 5 | [rawgraphs/rawgraphs-app](https://github.com/rawgraphs/rawgraphs-app) | 9,067 | 图形生成工作流；无需直接引入依赖 |
| 6 | [uber/react-vis](https://github.com/uber/react-vis) | 8,777 | React 可视化组件；原站为静态站，技术栈不同 |
| 7 | [NorthwoodsSoftware/GoJS](https://github.com/NorthwoodsSoftware/GoJS) | 8,513 | 节点与连接关系、流程图交互，可参考结构；许可需另核，GitHub 标 NOASSERTION |
| 8 | [antvis/F2](https://github.com/antvis/F2) | 7,998 | 面向移动端的图表，借鉴窄屏可读性 |
| 9 | [jwilber/roughViz](https://github.com/jwilber/roughViz) | 7,174 | 手绘图视觉，不一定适配苹果风格 |
| 10 | [pa7/heatmap.js](https://github.com/pa7/heatmap.js) | 6,382 | 热图依赖真实观察与数值，当前不适合 |
| 11 | [yyhsong/iDataV](https://github.com/yyhsong/iDataV) | 5,700 | 大屏数据展示，当前任务适配度低 |
| 12 | [Jannchie/Historical-ranking-data-visualization-based-on-d3.js](https://github.com/Jannchie/Historical-ranking-data-visualization-based-on-d3.js) | 4,634 | 仓库描述标 deprecated；历史排行与当前任务不匹配 |
| 13 | [hal9ai/awesome-dataviz](https://github.com/hal9ai/awesome-dataviz) | 4,476 | 可视化资料索引，不是运行项目 |
| 14 | [chartbrew/chartbrew](https://github.com/chartbrew/chartbrew) | 4,103 | 数据源与报告看板；需要真实数据和配置 |
| 15 | [TuiQiao/CBoard](https://github.com/TuiQiao/CBoard) | 3,098 | BI 看板，当前无业务数据库 |
| 16 | [iart-ai/motion-skills](https://github.com/iart-ai/motion-skills) | 3,010 | 图形动画工作流资料；不能据此断言动画质量 |
| 17 | [TalkingData/inmap](https://github.com/TalkingData/inmap) | 2,809 | 地理数据，与当前任务不匹配 |
| 18 | [unsplash/react-trend](https://github.com/unsplash/react-trend) | 2,469 | 迷你趋势图，需要真实时间序列 |
| 19 | [vizzuhq/vizzu-lib](https://github.com/vizzuhq/vizzu-lib) | 2,055 | 动画数据故事；学习阶段间连续性，动画需可停及文字可读 |
| 20 | [protectwise/troika](https://github.com/protectwise/troika) | 2,013 | 2D/3D 可视化；实现复杂，不必为静态站增加依赖 |

## 深读与可观察验收

1. [GoJS README](https://github.com/NorthwoodsSoftware/GoJS)：流程图以节点与连线表达关系；用于借鉴交接关系及连线逻辑，不搬运第三方素材或库。仓库的许可字段为 NOASSERTION，实际使用前须单独读完整许可。
2. [Vizzu README](https://github.com/vizzuhq/vizzu-lib)：数据叙事以可见阶段转换表达变化；本任务可将“发生了什么—哪里断了—怎样改善”做成可逐步操作的示意，不声称模拟动画是系统运行记录。
3. [AntV F2 README](https://github.com/antvis/F2)：面向移动端交互可视化；本任务要求 390px 宽能看清阶段、无全页横向滚动，复杂图应重排或提供可读替代。
4. [Plotly.js README](https://github.com/plotly/plotly.js)：交互图形依赖数据与规格；本任务未取得真实客户数据，应避免把虚构改善率展示成结果。
5. [GOV.UK 服务旅程](https://www.gov.uk/service-manual/design/map-a-users-whole-problem)：同时表现用户视角、后台流程及跨角色交接；[图像无障碍指南](https://design-system.service.gov.uk/styles/images/)指出复杂图除简短替代文本外还需可见的详细文本或数据替代。[Apple 视频播放指南](https://developer.apple.com/design/human-interface-guidelines/playing-video)建议使用熟悉的播放控制。

本次最低验收：
- 首屏图片服务于主题，并注明为生成或概念插图；不将其当作真实客户、真实照片或项目证据。
- 示意图清楚表达客户、客服与工程师交接、重复提供资料、信息未同步、进度不可见四个事实；样例明确标虚构。
- 有图像文字替代、视频/动画的播放暂停及可阅读内容；重要信息不会只依赖图片、颜色或动态。
- 390px 与桌面检查图形尺寸、文字截断、链接与操作，遵循减少动态效果设置。
- 原有 20 项候选与三条工作流模拟可继续使用；不能把视效改善说成流程已实测或商业效果已验证。

## 官方页面画面检查

- 使用 Chrome 打开 [F2 图表示例](https://f2.antv.antgroup.com/examples)，实际看到左侧类型导航与场景缩略图网格；每张缩略图对应清晰图名。这支持本任务以“具体场景 + 可点击图示”组织说明，但不应照搬示例中的虚构统计数值。
- 打开 [Vizzu 首页](https://lib.vizzuhq.com/latest/)，实际看到简洁引导、资料入口及动画叙事定位；当前首屏并非可检验的详细服务流程演示，因此只借鉴分步叙事原则。
- 打开 [GoJS 官方流程图示例](https://gojs.net/latest/samples/flowchart)；页面加载并显示编辑说明，但本次自动化截图中交互画布未呈现图形，不能声称已观察到节点拖动或动态交互；机制依据仍为官方文字说明。
