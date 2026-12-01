# AGENTS.md — AI 能力地图 · 开发规范

> 本文件是这个项目的「施工守则」。任何人（或任何 AI）改动本站前必须先读完。  
> 最后更新：2026-12-01 ｜ 适用目录：`ai-capability-map-site/`（git 仓库）

---

## 0. 三句话说明这个项目

1. **纯静态站**：无构建、无依赖、无后端。所有页面是手写 HTML + 内联/外链 JS，双击即可运行。
2. **内容即产品**：真正的工作量在内容正确性与时效性，不在样式。内容写错比样式丑严重得多。
3. **一个能力项 = 一整套发布单元**（卡片 + 路径 + 单元 + 题目），只加卡片不加后续，视为未完成。

本地预览（推荐，避免相对路径与字体问题）：

```bash
cd ai-capability-map-site && python3 -m http.server 8080
# 打开 http://localhost:8080/index.html
```

---

## 1. 文件职责（改之前先确认改哪个）

| 文件                                                                                        | 职责                                  | 改它的风险                              |
| ----------------------------------------------------------------------------------------- | ----------------------------------- | ---------------------------------- |
| `index.html`                                                                              | 能力地图主页：46 张能力卡、首屏统计、学习路线、资源矩阵、页脚    | **最高**。UI/配色/交互由站主维护过，禁止整段重写       |
| `ai-capability-map.html`                                                                  | 旧地址，跳转页（27 行）。保留只为外链不 404           | 低。不要恢复成完整页面                        |
| `ai-capability-question-pool.js`                                                          | **统一题池**：93 道选择题，六层各一组              | 高。所有测验与单元自测都依赖它                    |
| `ai-capability-quiz.html`                                                                 | 分层测验页：分组渲染、组内得分、通过线判定               | 中。逻辑改动要跑冒烟测试                       |
| `ai-capability-drills-data.js`                                                            | 实操题库数据：32 道 T1–T4                   | 中。字段缺失会白屏                          |
| `ai-capability-drills.html`                                                               | 实操题库页：筛选、验收勾选、5 维自评                 | 中                                  |
| `ai-capability-harness-scorecard.html` | Agent 运行时十维评分卡（交互工具）：0–2 锚点、可调权重、一票否决、导出 Markdown | 低。纯前端无数据依赖 |
| `ai-capability-learning-path.html`                                                        | 43 条专项路径概要（三阶段 × 6 条目）              | 中。`detailedSkills` 白名单决定「进入学习」是否显示 |
| `ai-capability-checkpoint.html`                                                           | 学习单元详情页：六段式模板 + 题池抽取                | 中。模板与字段强耦合                         |
| `ai-capability-checkpoint-l1-data.js`<br />`-l1b-data.js` / `-l2-data.js` / `-l5-data.js` | 单元正文数据，按层拆分                         | 中。ID 必须与路径页 key 一致                 |
| `ai-agent-learning-path.html`                                                             | Agent 专题深潜长页（独立体系）                  | 低。与主体系并行，暂未合并                      |
| `ai-keyword-dictionary-2026-09.html` / `-12.html`                                         | 关键词词典：9 月基线版 / 12 月增量版              | 低                                  |
| `ai-pm-assessment.html`                                                                   | 早期评估页（历史遗留）                         | 低。不在主链路                            |
| `专项学习内容编写指南.md`                                                                           | **内容生产 SOP**：六部分规则、题池引用、批量生产契约、进度基线 | 高。改它等于改所有人的生产标准                    |
| `assets/drills/*`                                                                         | 实操素材包（CSV / MD / JSON，虚构或公开）        | 低。**不得放真实客户数据**                    |
| `review/*`                                                                                | 规划与评审文档（建议表、术语表、执行计划、确认单）           | 低。只读参考，不参与运行                       |

---

## 2. 七条硬性约束（违反即回滚）

1. **不得整文件重写**。改动一律用「精确替换」，一次只动该动的行；禁止格式化、禁止重排属性、禁止统一引号风格。
2. **不得编造 URL**。资源链接必须来自已知官方域名或站内文件；不确定就不加，或标「待核验」。
3. **不得只改日期不改内容**。「校准至 2026-12-01」只有在内容真的更新后才允许写。
4. **不得新增卡片而不配套**。加卡片必须同时交付：路径概要 → 6 个单元 → 单元注册 → 该能力项 ≥2 道题 → 升版本号。
5. **不得把真实数据放进 `assets/drills/`**。素材必须虚构或公开可用，含客户信息一律拒绝。
6. **不得在 `bank` / `DRILLS` / `paths` 里留下重复 key**。重复会被后者静默覆盖。

---

## 3. 术语与编号契约（沟通用这几种写法）

| 对象      | 写法               | 示例                    | 说明                     |
| ------- | ---------------- | --------------------- | ---------------------- |
| 层       | `L1`–`L6`        | `L3`                  | 也叫 Layer，不叫「维度」        |
| 能力项（卡片） | `L{层}-{序号}`      | `L3-05` = 产品应用层第 5 张卡 | 序号按页面从上到下              |
| 分层测验题   | `Q-L{层}-{序号}`    | `Q-L2-03`             | 题池数组里的位置               |
| 专项路径    | `l{层}-{英文短名}`    | `l3-security`         | 等于 URL 的 `skill` 参数    |
| 学习单元    | `{phase}-{item}` | `1-1`                 | **必须与路径页生成的 key 完全一致** |
| 实操题     | `D-L{层}-{序号}`    | `D-L3-02`             | 数据文件的 `id`             |
| 修改建议条目  | `U-xx`           | `U-L3-05`             | 只出现在 `review/` 文档里     |

现行分布：46 项能力（7/7/10/9/6/7）、93 题（21/20/13/12/15/12）、32 道实操、43 条路径、84 个单元。

---

## 4. 三个数据源与它们的契约

### 4.1 题池 `ai-capability-question-pool.js`

```js
window.QUESTION_POOL = { l1:{ title, label, color, version, desc, questions:[...] }, ... }
// 每题：['知识点', '题干', ['选项A','B','C','D'], 'B', '解析', 'concept|mechanism|scenario', 'L3-05']
```

- 第 6 位题型缺省为 `concept`；`mechanism` 组有独立通过线 **≥80%**（总通过线 ≥75%）。
- 第 7 位是能力项编号，**必填**；写不出来说明题目太泛。
- 每层 `mechanism` 题不少于 4 道（否则 80% 等价于必须全对）。
- **改题必须升 `version`**（`foundation-v4` 这种），否则用户浏览器仍读旧答案（localStorage 缓存键含 version）。

### 4.2 实操 `ai-capability-drills-data.js`

```js
{ id, l:'l3', t:'T2', cap:'L3-04', mode:'通用|场景', min:180,
  name, scene, input, files:[...], task:[...], out, checks:[...], fails:[...] }
```

- `T1` 微操作 15–30min｜`T2` 场景演练 2–4h｜`T3` 故障诊断 1–2h｜`T4` 决策评审 1–2h。
- `mode` 比例维持 **约 30% 通用 / 70% 场景**；场景可用具体产品作参考，但**不得穷举成产品清单**。
- `checks` ≥3 条且可判定；`fails` ≥2 条写「人会怎么错」，不是「注意什么」。
- 通过条件由页面强制：验收线全勾 + 5 维自评 ≥7。

### 4.3 单元 `ai-capability-checkpoint-l*-data.js`

```js
const C=(id,title,duration,explanation[],objectives[],misconceptions[],noCodeLab[],
         codeLab{intro,code}, deliverable{title,items[]}, rubric[], quiz[],
         resources[], expertComment, pitfalls[], quizTags[]?, cap?) => {...}
window.L{层}_CHECKPOINT_SETS = { 'l3-security': {layer,title,version,checkpoints:[...]} }
```

- **自测不新写题**：给 `quizTags:[知识点,知识点,知识点]` + `cap`，页面从题池抽 3 题；标签必须命中题池真实知识点。
- 六段式固定：`01 Understand / 02 Practice / 03 Verify / 04 Self Check / 05 Deliver / 06 Sources`。
- 每条路径 6 个单元，P1/P2/P3 各 2 个，每个 30–60 分钟，**围绕同一个连续案例**。
- `version` 变更即清空该路径的单元进度，改内容必须升。

---

## 5. 发布单元：七件套（缺一不可）

> 依据 `专项学习内容编写指南.md` 第一节。只做第 1 条，视为未完成。

1. `index.html` 卡片：标题 / 描述 / tags / 资源徽章 / `data-reviewed`
2. `ai-capability-learning-path.html` 路径：三阶段 6 条目 + 实践任务 + 资源
3. 6 个单元正文写入对应 `-data.js`
4. 在 `window.L{层}_CHECKPOINT_SETS` 注册，并在 `checkpoint.html` 引入脚本
5. **三张映射表必须同改**（最容易漏，漏了卡片就没有编号/图标/「进入专项学习」）：
   - `index.html` 的 `skillIds.{层}` 数组：按卡片**文档顺序**补上路径 ID，长度要与该层卡片数一致
   - `index.html` 的 `icons` 表 + `<symbol id="i-{路径ID}">`：缺 symbol 则图标空白
   - `learning-path.html` 的 `catalog` 数组：缺则上一篇/下一篇跳过该路径
6. 把路径 ID 加入 `learning-path.html` 的 `detailedSkills` 白名单（否则路径页的「进入学习」不显示）
7. 该能力项在题池里 ≥2 题，并升 `version`

自检命令（在 `ai-capability-map-site/` 下执行，输出应全部 `OK`）：
```bash
node -e "const fs=require('fs'),s=fs.readFileSync('index.html','utf8');const m=s.match(/var skillIds = \{([\s\S]*?)\n  \};/)[1];const map={};m.replace(/(\w+): \[([^\]]*)\]/g,(_,k,v)=>map[k]=v.split(',').map(x=>x.trim().replace(/'/g,'')).filter(Boolean));const ic=eval('('+s.match(/var icons = (\{[^}]*\})/)[1]+')');['foundation','skills','product','business','efficiency','income'].forEach(id=>{const i=s.indexOf('id=\"'+id+'\"'),j=s.indexOf('</section>',i);const n=(s.slice(i,j).match(/class=\"feature-card/g)||[]).length;const a=map[id]||[];console.log(id,n===a.length?'OK':'MISMATCH','noIcon:',a.filter(x=>!ic[x]).join(',')||'-')})"
```

同时更新四处计数：首屏统计、层内「N 项能力」、各层「开始测验 · N 题」、资源矩阵行。

---

## 6. 常见任务 Runbook

**A. 改一张卡的文案/tags**

1. `git status` 确认工作区干净
2. 在 `index.html` 里精确定位该卡的 `<p>` 或 `.tags`，只替换该字符串
3. 若改的是事实（模型名、政策时间表），同步检查题池里是否有相关题需要改
4. 提交：`R?：<一句话>`；打 tag

**B. 加一道题**

1. 写入题池对应层 `questions` 末尾，带题型与能力项编号
2. 升该层 `version`
3. 同步 `index.html` 里该层「开始测验 · N 题」
4. 冒烟：`node -e` 跑题池 + 分组，确认 `mechanism` 组仍 ≥4 题

**C. 加一个学习单元**

1. 先读 `专项学习内容编写指南.md` 第七节（输入/输出契约）
2. 写入 `-data.js`，`id` 用 `{phase}-{item}`
3. `quizTags` 三个标签必须在题池里存在
4. 打开 `checkpoint.html?skill=<路径>&checkpoint=<id>` 验证

**D. 加一道实操题**

1. 写入 `ai-capability-drills-data.js`，补齐 14 个字段
2. 需要新素材就放 `assets/drills/`（虚构或公开）
3. 打开 `ai-capability-drills.html?layer=<层>` 确认筛选与展开正常

**E. 改一条路径的标题/描述**

1. 只改 `P(...)` 里对应参数
2. 若改了 `skill` 键名，必须同步：`detailedSkills`、单元 `SETS` 的键、`checkpoint.html` 的注册

---

## 7. 提交前校验清单

```bash
cd ai-capability-map-site

# 1) 所有 JS 语法
for f in *.js; do node -e "new Function(require('fs').readFileSync('$f','utf8'))" || echo "FAIL $f"; done

# 2) HTML 内联脚本语法（示例）
node -e "const s=require('fs').readFileSync('ai-capability-quiz.html','utf8');new Function(s.match(/<script>\nconst O=[\s\S]*?<\/script>\s*<\/body>/)[0].replace(/<\/?script[^>]*>/g,''))"

# 3) 结构配对（div / tr 必须平衡）
python3 -c "s=open('index.html',encoding='utf-8').read();print(s.count('<div'),s.count('</div>'),s.count('<tr>'),s.count('</tr>'))"

# 4) 计数一致性（下面四个数字必须一致）
grep -o 'class="feature-card' index.html | wc -l     # 46
grep -o "stat-num\">[0-9]*</div><div class=\"stat-label\">核心能力项" index.html
grep -o '开始测验 · [0-9]* 题' index.html
```

人工检查四项：

- [ ] 链接闭环：卡片 → 路径 → 6 个单元 → 返回，四跳都能打开
- [ ] 没有只改了日期没改内容的地方
- [ ] 没有新增的 URL 无法访问
- [ ] 没有把站主的 UI 改回去

---

## 8. 版本与回滚

| tag / commit                     | 含义          |
| -------------------------------- | ----------- |
| `baseline-2026-12-01`            | 本轮改造前的基线    |
| `r1-done` … `r7-done`、`r65-done` | 每轮交付点，可单独回滚 |
| `backup-20261201-0404`           | 站主手动备份点     |

```bash
git checkout <tag> -- <文件>          # 只回滚单个文件
git diff <tag> -- index.html          # 只看某轮改了什么
git switch -c try-xxx                 # 大改用分支，main 保持可发布
```

远程推送需要在本机执行（自动执行会被网络策略拦截）：

```bash
git push origin main --tags
```

---

## 9. 内容写作规范（比代码规范更重要）

1. **先写旧机制，再写新变化**：2026 年很多新词是重新命名，不写旧机制就无法判断是否真跃迁。
2. **数字带「约」，并给时点**：如「约 40% 的 PR 由 agent 起草（2026-09）」。不确定就写量级，不写精确值。
3. **区分事实 / 推断 / 话术**：卡片与单元里不要出现「赋能、抓手、闭环打通」这类不可验证表述。
4. **写清失效条件**：任何建议都要配「什么情况下停止」。
5. **时效锚点**：时效性陈述写成「截至 2026-12」，并进季度复查；过季条目标注失效，不直接删。
6. **一个案例贯穿一条路径**：6 个单元共用同一业务案例，交付物可叠加成一份作品。

---

## 10. 当前状态与待办

| 维度   | 现状                                                                              |
| ---- | ------------------------------------------------------------------------------- |
| 能力项  | 46 项（L1 7 / L2 7 / L3 10 / L4 9 / L5 6 / L6 7），全部带 `data-reviewed="2026-12-01"` |
| 分层测验 | 93 题，三层分组（概念/机制/场景），机制组 ≥80%                                                    |
| 实操题库 | 32 题，T1–T4 全类型；11 道题挂了素材包，共 7 个真实文件（`assets/drills/`），其余走公开数据                   |
| 专项路径 | 43 条；**84 / 270 个单元**已完成（L1 42 满配、L2 36 满配、L5 6）                                |
| 词典   | 9 月基线版 + 12 月增量版（33 条）                                                          |

**待办（按优先级）**

1. L3 / L4 / L6 共 **186 个单元**：按 `专项学习内容编写指南.md` 第七节 SOP 批量生产，不得先做浅版后补深度。
2. `l2-agent` 独立深潜页尚未并入统一单元体系（可选）。
3. 题库里 6 层的 `tasks[]` 字段已不渲染，属死数据，可择机清理。
4. `ai-pm-assessment.html` 未纳入新体系（历史遗留）。

---

## 11. 如果要交给另一个 AI 继续写内容

给它三样东西，它就能产出可直接合并的内容：

1. 本文件（规范）
2. `专项学习内容编写指南.md` 第七节（输入/输出契约 + 自检表）
3. 目标路径 ID 与能力项编号（如 `l3-security` + `L3-05`）

并要求它交付：6 个单元正文 + `quizTags`（不得自造题）+ 该能力项 ≥2 道新题 + 自检表。产出后按第 7 节校验清单验收。
