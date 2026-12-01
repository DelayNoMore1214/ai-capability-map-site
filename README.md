# AI 能力地图

面向 AI 产品经理的静态学习站点。按 L1–L6 六层组织 46 项能力，串联能力卡片、分层测验、专项路径、学习单元、实操题与关键词词典。

> 内容校准：2026-12-02（按当前仓库文件核对）  
> 仓库：https://github.com/DelayNoMore1214/ai-capability-map-site

## 当前内容规模

| 模块 | 数量 | 说明 |
|---|---:|---|
| 能力层级 | 6 | L1 认知地基、L2 核心技能、L3 产品应用、L4 业务赋能、L5 个人提效、L6 副业变现 |
| 能力卡片 | 46 | 各层分布 7 / 7 / 10 / 9 / 6 / 7 |
| 分层测验 | 93 题 | 各层 21 / 20 / 13 / 12 / 15 / 12；分概念、机制、场景三组，机制组通过线 80% |
| 专项路径 | 45 条 | 每条三阶段 6 个条目；另有 `l2-agent` 独立深潜页不在统一路径体系内 |
| 学习单元 | 78 / 270 | L1 42、L2 30、L5 6；其余 192 个待补 |
| 实操题 | 32 道 | 覆盖 T1–T4；7 份素材包，均为虚构或公开数据 |
| 关键词词典 | 2 版 | 2026-09 基线版、2026-12 增量版 |
| 评分卡 | 1 个 | Agent 运行时十维评分工具 |

## 快速开始

纯静态站：无构建、无依赖、无后端。

方式一：直接用浏览器打开 `index.html`。

方式二：用本地服务器预览（推荐，避免相对路径与字体问题）：

```bash
cd ai-capability-map-site
python3 -m http.server 8080
```

浏览器访问 `http://localhost:8080/index.html`。`cd` 是进入网站目录；`python3 -m http.server 8080` 会在本机启动预览服务，不会修改文件；若 8080 被占用就换成 8081；按 `Ctrl+C` 停止服务。

## 站点入口

- [能力地图主页](index.html)：46 张能力卡、首屏统计、学习路线、资源矩阵。
- [分层测验](ai-capability-quiz.html)：按 L1–L6 分组渲染，即时判题与解析，进度存本地。
- [专项学习路径](ai-capability-learning-path.html)：45 条路径，三阶段清单与实践任务。
- [学习单元详情](ai-capability-checkpoint.html)：六段式单元正文，自测题从统一题池抽取。
- [实操题库](ai-capability-drills.html)：32 道 T1–T4 实操题，含验收勾选与 5 维自评。
- [Agent 运行时评分卡](ai-capability-harness-scorecard.html)：十维锚点、可调权重、一票否决、导出 Markdown。
- [Agent 专题深潜](ai-agent-learning-path.html)：与主体系并行的独立长页。
- [关键词词典 2026-09](ai-keyword-dictionary-2026-09.html) / [2026-12](ai-keyword-dictionary-2026-12.html)。
- [早期评估页](ai-pm-assessment.html)：历史遗留，不在主链路。
- [旧地址跳转页](ai-capability-map.html)：保留旧外链，避免 404。

## 目录结构

```text
ai-capability-map-site/
├── index.html                          # 主页：能力卡、统计、路线、资源矩阵
├── ai-capability-map.html              # 旧地址跳转页
├── ai-capability-question-pool.js      # 统一题池：93 道选择题
├── ai-capability-quiz.html             # 分层测验页
├── ai-capability-learning-path.html    # 45 条专项路径与 catalog
├── ai-capability-checkpoint.html       # 学习单元详情页
├── ai-capability-checkpoint-l*-data.js # L1 / L1B / L2 / L5 单元正文
├── ai-capability-drills-data.js        # 32 道实操题数据
├── ai-capability-drills.html           # 实操题库页
├── ai-capability-harness-scorecard.html # 十维评分卡工具
├── ai-agent-learning-path.html         # Agent 专题深潜页
├── ai-keyword-dictionary-*.html        # 9 月基线版 / 12 月增量版
├── ai-pm-assessment.html               # 早期评估页（历史遗留）
├── assets/drills/                      # 7 份实操素材（虚构或公开）
├── deepseek-harness/docs/              # DeepSeek Harness 中文文档副本
├── tools/check-cardmap.js              # 卡片-路径映射自检
├── AGENTS.md                           # 开发规范、数据契约、发布与回滚
├── 专项学习内容编写指南.md              # 内容生产 SOP
└── README.md                           # 本文件
```

## 数据与维护约定

- `ai-capability-question-pool.js`：所有测验与单元自测共用；改题必须升该层 `version`，否则浏览器可能仍读旧答案。
- `ai-capability-drills-data.js` 与 `assets/drills/`：实操题与素材；不得放真实客户数据。
- `ai-capability-checkpoint-l*-data.js`：六段式学习单元；自测题通过 `quizTags` 从题池抽取，不新写题。
- 新增能力项必须同时交付「七件套」：卡片、路径、6 个单元、单元注册、三张映射表（`skillIds` / `icons` + `symbol` / `catalog`）、`detailedSkills` 白名单、该能力项至少 2 道题并升版本。详见 `AGENTS.md`。
- 改完卡片或路径后运行自检：

```bash
node tools/check-cardmap.js
```

`node` 是 JavaScript 运行环境；这步只读取文件并校验卡片、路径、图标和目录映射，不会改动网站。全部输出 `OK` 才算通过；若出现 `FAIL`，说明有卡片点不进去、缺图标或缺目录项。

## 校验与回滚

- 提交前按 `AGENTS.md` 第 7 节检查 JS 语法、HTML 结构、计数一致性与链接闭环。
- 仓库用版本标记（tag）记录每轮交付点：`baseline-2026-12-01`、`r1-done` 至 `r7-done`、`l605-eval` 等。
- 只回滚单个文件：`git checkout <tag> -- <文件>`。
- 推送到 GitHub：`git push origin main --tags`。这步把本地提交和版本标记上传；失败时 GitHub 保持旧状态，不会破坏本地文件。

## 数据与隐私

- 实操素材全部虚构或来自公开资料，不含真实客户数据。
- 站点正文不含真实人名、联系方式或个人履历。
- 提交作者信息由本机 Git 配置写入提交历史，公开仓库中可见。

## 说明

- 本站面向 AI 产品经理，重点是可解释、可验收、可决策，不追求技术深度表演。
- 时效性表述以「截至 2026-12」为锚点，按季度复查；过季条目标注失效，不直接删除。
- 外部链接只指向公开学习资源或站内文件；改写规则见 `AGENTS.md` 第 2 节。
