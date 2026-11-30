---
name: mod-workflow
description: 用于把一个已安装的 Probably Stolen 社区 mod 接进提取管道和在线 wiki, 或继续一个做到一半的 mod.
---

# 接入一个 mod 的 workflow

读完这一份就知道先做哪一段, 每段什么时候算做完, 什么时候该停下来问人. 阶段细节在
三份阶段手册里; 这里只做路由, 不重复步骤.

## 阶段

| 阶段 | 执行者 | 手册 | 产物 | 阶段门 |
|---|---|---|---|---|
| P0 Intake | 主 agent + 人 | 本页 | ledger 里的范围, 差分口径, 成人向与否, 目标分区 | 人确认范围 |
| P1 Extract | 子代理分析, 主 agent 验收 | `mod-onboarding` | 声明, `MOD_TABLE` 行, 对账测试, 临时导出报告 | 本仓库测试全绿; 临时导出无 `unavailable`, 无未声明注册 |
| P2 数据落库 | 主 agent | 本页 | 在线仓库的 `data/` 与占位贴图 | 导出成功 |
| P2b Icon | 主 agent, 可分子代理调查 | `references/icons.md` | 补图与 `no-icon.txt` | `workflow.js icons --strict` 无未处理; 构建通过 |
| P3 素材审查 | 人 | `asset-review` | 审查表与落库贴图 | `review check` 无未审; `review slots` 一致 |
| P4 Entries | 子代理按批写, 主 agent 验收 | `wiki-entries` | 分区 (如需), Mod 页, 机制页, 物品词条 | 批级检查通过; 构建通过; `entries-report` 不低于线; 结构检查通过 |
| P5 Verify | 主 agent | 本页 | 验收摘要 | `workflow.js verify` 全绿 |
| P6 Publish | 主 agent + 人 | 本页 | fork 分支与 PR | 人确认后才 push |

依赖: P1 -> P2 -> P2b -> {P3, P4} -> P5 -> P6. P2b 与 P4 都只依赖 P2 的导出数据, 可以并行;
P3 要等 P2b 的补图落库 (补图本身也要过素材审查).

P5 不做改动前后的两份构建对比. 只有改动共享提取或构建代码时, 才由人决定是否额外
对比一次; 新增一个 mod 时现有页面本来就不会变.

## 标准 loop

每一段都跑同一套循环:

1. **survey**: 跑 `workflow.js status`; 只读当前阶段的手册和它点名的文件.
2. **slice**: 用 `batches` 或 `scaffold` 切批; 批次之间文件不相交, 每批一个子代理能做完.
3. **dispatch**: 主 agent 从块库组装 prompt, 按这一批的实际任务改写后分派.
4. **self-check**: 子代理先跑 `verify --batch`, 不合格自己修; 只回一行摘要.
5. **accept**: 主 agent 跑批级检查; 失败只退回这一批.
6. **record/gate**: 通过后跑该段的全检, 记 ledger, 进入下一段.

## 主 agent 与子代理

- 主 agent: 切批, 从块库组装 prompt, 按任务补全和改写, 分派, 收摘要, 批级验收,
  抽查, 把关. 不读子代理写出的全文.
- 子代理: 只做被分派的那一批; 先自检; 不改其它文件; 读不到输入或规则冲突时停下来
  报告, 不猜.
- 并发同时最多 3-4 个; 批次之间文件不相交.
- 单件小修主 agent 直接做, 不必为一件小事启动子代理.

## prompt 块库

- 块在 `references/prompts/blocks/`; 默认组合和改写规则在
  `references/prompts/assemble.md`.
- `scaffold` 与 `batches` 生成的 `*.prompt.reference.md` 只是参考稿, 不是最终稿.
- 主 agent 必须按任务增删块, 改措辞, 补这一批特有的源码线索; 参考稿偏离实际时以
  实际任务为准.
- 组装后的 prompt 至少覆盖十节: 角色与目标, 工作目录与边界, 输入, 输出, 字段规则,
  写作要求, 完整示例, 自检清单与命令, 返回格式, 失败处理.
- 子代理的 description 用固定形状: `写 <modId> 批次 n/m` 或 `分析 <modId> 声明`.

## 停点

只有这四处停下来问人:

1. 范围: 收录哪些物品, 差分怎么处理, 是否成人向, 归到哪个分区.
2. 素材: 哪些图能进 wiki; 只能由人在审查网页上勾选或手工改表.
3. 发布: push, PR, 镜像; 内容签收也在这里, 看 P5 摘要和抽样, 不读全文.
4. 不可逆或破坏性操作.

其余决定自己裁定, 记 `Ruling: 决定 - 理由 - 错了的代价` 进 ledger, 继续走.

## 检查分级

- 批级: 每批物品词条回来跑 `workflow.js verify --batch <文件>`; 只查该批, 不跑构建.
  机制页不走物品批检, 由 P5 的 contract 和 `entries-report` 兜.
- 图标检查: P2b 每个 mod 一次 `workflow.js icons --strict`; 改过补图就重导一次, 让数据里的 icon 跟着改写.
- 构建快检: 每 2-3 批或每批合并后跑一次; 只保留 FAIL 行.
- 全检: P1 和 P5 各一次. P1 跑本仓库测试; P5 跑 `workflow.js verify`.
- 最后一批刚跑过构建且之后没有改动时, P5 可以跳过构建.

## ledger

`.superpowers/workflow/<modId>/progress.md`. 每段固定一行状态, 最多四行:

```markdown
# <modId>

- 范围:
- 差分:
- 成人向:
- 目标分区:

## P0 Intake
- 状态: done
- 证据: 用户确认收录全部物品; 成人向; 归入成人向扩展

## P4 Entries
- 状态: partial
- 证据: 批次 3/5 通过; 构建快检 ok
- 返工: 批次 2 的 related 引用了折叠 id, 已退回该批

## P2b Icons
- 状态: done
- 证据: 无图 5 件; 补图 3, 登记无图 2 (`no-icon.txt`); icons --strict 通过

## P6 Publish
- 状态: pending
- 证据: 等用户确认 push
```

`status` 只读 `- 状态:` 这一行, 不解析自由文本. 上下文压缩后以 ledger 和 git 为准.

## 命令

```bash
node tools/workflow.js status --mod <id> [--repo <在线仓库根>]
node tools/workflow.js scaffold extract --mod <id>
node tools/workflow.js scaffold entries --repo <在线仓库根> --mod <id> [--batch-size 10]
node tools/workflow.js batches --repo <在线仓库根> --mod <id> [--size 10]
node tools/workflow.js icons --repo <在线仓库根> --mod <id> [--strict]
node tools/workflow.js verify --repo <在线仓库根> --mod <id> [--batch <文件>] [--skip-test] [--skip-build]
```

批次文件和参考稿在 `.superpowers/workflow/<modId>/batches/`; 参考稿不是最终稿.

## 按需读

- 进入某段才读对应手册; 不把三份手册一次读进来.
- `references/prompts/blocks/` 只在组装 prompt 时读.
- 输出契约在 `references/output-contract.md`; 只查最低结构.
- 反编译缓存, 审查表, 导出数据直接复用; 没变的东西不重算.

## 常见错误

- 跳过阶段门, 或把 P3 的素材判定交给模型.
- 把参考稿原样照发; 参考稿只是起点.
- 给子代理一份缺规则, 缺示例, 缺自检的短 prompt.
- 子代理写偏后整批重写; 应该只退回出问题的那一批.
- 为"确认没变"重复生成两份构建.
- 在写词条期间每批都跑本仓库全量测试.
- 把 ledger 写成流水账; 只记决定, 证据, 返工和停点.
