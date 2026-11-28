---
name: wiki-entries
description: 用于给一个已经接进提取管道的 mod 写在线 wiki 的条目, 包括 Mod 导航页、物品词条、从源码反推的机制文档与可选的差分处理。
---

# 给一个 mod 写 wiki 条目

读完这一份就能独立做完。在线仓库的写作规范、构建检查、CMS 字段以它的
`AGENTS.md` 和 `templates/` 为准, 这里只说怎么把条目写到该有的深度、写完怎么核。

建议先用需求澄清类的 skill 把范围问清楚。写词条和读反编译源码是量大的活,
建议交给额度消耗低的模型或子代理分批做, 自己负责抽查出处与最终把关。

## 阶段契约

- 在 workflow 里的位置: P4 Entries.
- 前置: P2 的数据已经落库 (占位图即可); 输入是导出数据, 反编译缓存, mod 的 README.
- 产物: 分区 (如需), Mod 页, 机制页, 物品词条.
- 阶段门: 每批物品词条 `workflow.js verify --batch` 通过; 机制页不走物品批检,
  由全检 contract 与 `entries-report` 兜; 在线构建通过; `entries-report` 不低于线;
  结构检查通过.
- 失败: 只退回出问题的那一批, 不重写全批.
- 命令: `node tools/workflow.js scaffold entries ...`, `batches ...`,
  `verify --batch ...`.
- 子代理: 默认按批分派. 子代理拿主 agent 改写后的 prompt 和该批批次文件, 不读完整
  skill, 不读其它批次. `*.prompt.reference.md` 只是参考稿, 主 agent 必须按任务改写.

## 开始之前: 先看差分

```bash
node tools/review.js variants --data <导出目录>/data --out <报告文件>
```

差分是「数值相同、图标或名字不同」的一组组物品。规则:

- **不为差分的每一件各建一页**。折叠写法之后写进声明 (由声明侧决定), 词条里
  用一件主条目列出全部差分。
- 报告会说每组「各建一页要审多少张图」。涉及素材审查 (成人向) 的组, 先把
  这个数字告诉用户, 由用户决定建页还是折叠; 不要自己替用户决定。
- 脚本盘出来的才是差分。不要让模型看着图标或名字去判断哪些是差分。

## 输入与产出

输入: 一次导出的 `<导出目录>/data/` (含 `mods/<modId>.json`)、这个 mod 的反编译
缓存、mod 目录里的 README。

产出 (按在线仓库的目录结构):

1. `content/mods/<modId>/_index.md` — Mod 导航页;
2. `content/mods/<modId>/items/<物品 ID>.md` — 收录的每件物品一份;
3. `content/mods/<modId>/mechanics/<文件名>.md` — 一个独立机制主题一篇, 文件名
   带 mod 前缀 (避免与别的 mod 同名覆盖);
4. 可选的 `content/mods/<modId>/redirects.yaml` (别名与搜索关键词);
5. 需要新分区时, `content/sections/<别名>.md`。

## 执行顺序

1. **把数据落进在线仓库**。导出的 `data/` 与贴图镜像要先在仓库里 (用占位图或已
   审过的图), 否则词条引用的物品与图标对不上。分区文件里列的 mod 必须已经有
   数据文件, 顺序反了构建直接失败。
2. **列机制主题**。读反编译源码, 把这个 mod 的独立机制列出来, 一个主题一篇,
   不要把所有东西塞进一篇。做法见 `references/reverse-engineering-mechanics.md`。
3. **写 Mod 导航页**。照 `templates/mod-nav.md` 的结构: 适用版本、简介、收录
   内容表 (机制与物品的入口)、快速上手、版本说明。前置 mod 写进
   `prerequisites`; 简介写两三句话, 不要整段照抄 manifest (群号、安装说明、
   多语言混杂都要去掉)。
4. **分批写物品词条**。一批十来件, 每批先读要用的源码文件。每件词条的字段:
   `item_id` (等于文件名)、`mod`、`usage` (平均不少于 2 条, 每条带 `type` 与
   `source`)、`sources` (**每项只有 `source`、`detail`、`probability` 三个键**;
   出处写进 `detail` 末尾, 形如 `（据 文件:行号）`, 不要在一个项里重复写
   `source` — YAML 会覆盖, 来源名就丢了)、`related` (平均不少于 3 条)、
   `notes`、`categories`。深度基准与样例见 `references/depth-baseline.md`。
5. **跑构建与对账**。在线仓库 `npm run build` (检查码见
   `references/build-checks.md`), 再跑本仓库的完成度对账脚本:
   ```bash
   node tools/entries-report.js --repo "<在线仓库根>" --mods <逗号分隔的 mod id>
   ```
   线: coverage ≥ 85%, 每件平均 usage ≥ 2、related ≥ 3, 缺出处 0, 悬空 0;
   低于线就回去补那一批。
6. **停点: 交人看**。把条目数、机制篇数、差分处理方式、完成度对账结果交给用户,
   确认之后再谈推送。

## 页面里的相对链接

机制页输出在 `dist/mechanics/<slug>.html` (不是 `mods/<id>/mechanics/`), 所以:

| 从 | 到 | 写 |
|---|---|---|
| 机制页 | Mod 页 | `../mods/<modId>.html` |
| 机制页 | 物品检索器 | `../search.html` |
| 机制页 | 同目录另一个机制页 | `<slug>.html` |
| Mod 页 | 机制页 | `../mechanics/<slug>.html` |

写错一层就是 `[links] FAIL` 断链。每写完一批就跑一次构建, 别攒到最后 —
本次有两次是"子代理写完、主 agent 首轮扫描之后才落盘"的文件漏了链接。

## 文件名与物品 id 的差异

真实 id 可能带撇号 (`Maid'sTail`), 而文件名只允许英文、数字、短横线、下划线、
点和中文。写法: 文件名把撇号换成短横线 (`maid-s-tail.md`), `item_id` 同步写
`maid-s-tail`; 构建会把"去掉标点后同名"的文件归到真实物品 (在线仓库
`tools/build/item-ids.js` 的兜底), 词条仍然挂在数据里的物品上, 不会变成纯手写物品。

## 做完之后怎么复验

- 每个收录的物品都有词条, 或有逐件的理由 (没建的写清为什么)。
- `usage`、`sources`、`related`、`notes` 四个字段齐全; 每条 `usage` 与
  `sources` 都有出处。
- 抽查出处: 随便挑五条数值, 回反编译缓存或 README 能找到; 找不到就是错的。
  推不出的写「待补充」, 不要编。
- `related` 里的 id 都在数据里 (不能引用被折叠的差分或没导出的物品)。
- 正文里没有 `![]()` 图片引用 — 图标走数据里的 `icon`, 不往正文贴原图。
- 构建通过, 完成度对账不低于线 (物品覆盖 85%、四字段齐全、每 mod 至少一篇机制)。

## 改动怎么进在线仓库

- 走 fork 加 PR, 不直接推上游。开分支前先 `git fetch origin`, 从最新的
  `origin/main` 开。
- push 之前核对两件事: 要推的文件里没有本仓库的 `docs/`、`content/`、`review/`、
  `tmp/` 等不该推的东西; 目标 remote 是你自己的 fork, 不是上游。
- **任何 push 与 PR 之前都先问用户。**

## 常见错误

- 只给「有内容可写」的物品建词条, 其余跳过。深度的线是覆盖与字段齐全, 不是
  挑好写的写。
- `related` 只写两三件就交差。基准是平均 3 条以上; 每件物品至少关联同 mod 的
  同组物品、前置 mod 的相关物品、用到它的机制。
- 缺出处, 或出处写着「据 XX」但那个文件里根本没有这个数。
- `related` 引用了被折叠的差分、或数据里不存在的 id; 构建检查会拒。
- 把整段 manifest 描述贴成 Mod 页正文 (含群号、安装步骤、英文原名)。
- 直接往正文里贴 mod 的原图。图标要经过数据与素材审查。
- 机制文档写成「功能介绍」而不是「怎么运作」: 缺触发条件、数值表或出处。
- 在一个 `sources` 项里写两次 `source:`。YAML 后者覆盖前者, 来源名 (例如
  「垃圾场拾荒」) 被换成出处位置, 词条上就只剩一串文件名。
- 多批并行写词条时让两批的 id 列表重叠 (边界物品), 后写的覆盖先写的。批次
  一律用脚本从数据切片, 不要手写 id。
- 攒到最后才跑构建。每批回来跑一次, 断链和格式问题当场暴露。
