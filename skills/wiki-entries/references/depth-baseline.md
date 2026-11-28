# 条目深度基准

「至少达到现有触手系列 mod 的深度」。下面是 2026-11-27 对在线仓库现状的统计,
数字是统计值, 不是拍脑袋:

| 指标 | 现状 |
|---|---|
| 物品词条覆盖 | 有数据的 74 件物品里 65 件有词条文件 (88%) |
| 四个手写字段 | 有词条的物品里 `usage`、`sources`、`related`、`notes` 基本都有非空值 (92%～100%) |
| 每件平均 | 2 条多 `usage`、1 条 `sources`、3～4 条 `related` |
| 出处 | 每条 `usage` 带 `source`; `sources` 带 `detail`, 能推的带 `probability` |
| 机制文档 | 12 篇, 每 mod 1～3 篇, 平均约 2000 字一篇 |
| 词条正文 | 不写, 内容都在字段里 |

新条目要达到的线:

- 收录的物品里至少 **85%** 有词条文件, 没建的逐件有理由;
- 有词条的物品四个手写字段齐全, 每条 `usage`、`sources` 都带出处;
- 每个 mod 至少一篇机制文档, 一个独立机制主题一篇;
- **`usage` 平均不少于 2 条, `related` 平均不少于 3 条** — 按 mod 算平均,
  不是每件都卡死, 但平均不到就是深度不够;
- 篇幅不低于基准的平均值; 机制文档以数值表和流程为主, 不用凑字数。

## 一份物品词条的骨架

字段名与取值以在线仓库 `admin/config.yml` 为准; 下面只是结构示例, 内容换成
真实物品。

```markdown
---
item_id: 'brood_egg'          # 等于文件名
mod: 巢穴扩展                  # 必须是所在 Mod 目录的 ID
title: ''                     # 有数据的物品留空, 用数据里的名字
usage:
  - type: 'story'             # 取值见 config.yml
    text: '在巢穴的第三阶段作为交付物使用。'
    source: '据 NestStage.cs:120 与 zh.csv 的 nest_egg_usage'
  - type: 'craft'
    text: '第二个用途, 同样写清怎么用。'
    source: '据 Recipe.cs:44'
sources:
  - source: '巢穴事件'
    detail: '进入第三阶段后每晚有概率刷新, 交付后推进下一阶段。'
    probability: '1/3 (据 NestStage.RollEgg)'
categories:
  - '剧情道具'
related:
  - 'brood_larva'             # 同 mod 的下游物品
  - 'brood_nest'
  - 'some_adult_goods_item'   # 前置 mod 的相关物品
notes: '交付前不能出售; 从所有库存消失时事件会重新刷。'
---
```

- `title` 只在**纯手写物品** (文件名对不上任何已导出物品 id) 时必填; 有数据的
  物品留空, 页面用数据里的名字。
- `categories` 写中文品类 (数据里的 categories 是游戏内部 key, 不要直接抄)。
- `related` 至少 3 条, 优先同 mod 同组、前置 mod、用到它的机制。

## 机制文档的骨架

照 `templates/mechanic-system.md` 组织, 一份讲清一个主题:

```markdown
---
title: '巢穴阶段与刷新'
mod: 巢穴扩展
---
*适用版本: ...*

## 触发条件
| 条件 | 说明 | 来源 |
...

## 运作流程
1. ... (据 NestStage.cs:88)
2. ...

## 数值一览
| 项 | 值 | 来源 |
| --- | --- | --- |
| 刷新概率 | 1/3 | NestStage.RollEgg (NestStage.cs:140) |
```

数值一览每行的「来源」列写文件名加行号; README 可以当出处但要注明「据
README」。推不出的写「待补充」, 不要自己补数。
