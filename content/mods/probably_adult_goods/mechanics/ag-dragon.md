---
title: 幻龙陈列盒
mod: probably_adult_goods
---
*适用版本：可能是成人用品（probably_adult_goods）v1.1.3（据数据 probably_adult_goods.json 的 version）*

幻龙陈列盒是一件九格展示容器：每一格只接受某一型号的幻龙，集齐九种后悬浮提示会显示满收藏。它不扩容、不参与升级，价格 300，占地 4×3（据 DragonDisplayCase.cs:98；尺寸据数据 probably_adult_goods.json 的 dragon_display_case 条目）。盒子内置九张空槽剪影，空着时能看到该格该放哪一型（据 DragonDisplayCase.cs:9、49-57）。

## 触发条件

- 触发时机：放置发明家库存时（`OnPlaceInventorStock`），mod 检查玩家持有与前台陈列，决定是否往店铺直售表补一个陈列盒（据 ShowcaseClients.cs:45-62）。
- 前置条件：mod 内容处于启用状态；玩家已持有的陈列盒数量小于配置上限；店铺前台当前没有陈列盒（据 ShowcaseClients.cs:47-62）。
- 概率与判定：没有随机数，条件满足就直接调用 `AddDirectSellingItemToTable` 上架（据 ShowcaseClients.cs:59-61）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 上架 | 持有数少于上限且前台没有时，陈列盒被加入店铺直售表，由杰克逊博士出售 | 补货见 ShowcaseClients.cs:53-62；博士售卖见 README 第 13 行 |
| 2. 打开 | 物品自带内容窗口，窗口里是一行九个格位（`SetColumns(9)`） | 据 DragonDisplayCase.cs:81-83 |
| 3. 放入 | 每个格位有自己的准入判定：放入物品的 id 必须等于该格预设的型号 | 据 DragonDisplayCase.cs:37-43 |
| 4. 空槽剪影 | 格位为空时显示 `dragon_slot_N` 剪影，放入后隐藏，取出后重新出现 | 据 DragonDisplayCase.cs:49-57、58-66 |
| 5. 计数 | 遍历盒内所有子物品，按九种型号去重后统计 | 据 DragonDisplayCase.cs:132-161 |
| 6. 查看进度 | 鼠标悬浮时追加一行「幻龙陈列盒：X/9 种」 | 据 DragonDisplayCase.cs:163-169 |

规则要点：

- 九个格位按 Ⅰ 到 Ⅸ 排列，第 N 格只认 `fantasy_dragon_N`，放错型号会被拒绝（据 DragonDisplayCase.cs:11、43、79、122-130）。
- 判定只看物品 id，不检查品质，所以同型号的任意品质都能放进对应格（据 DragonDisplayCase.cs:43；文案见 ProbablyAdultGoods.Localization.zh.csv:173）。
- 计数按型号去重：同一型号即使放了多件，收集进度仍然只算一种（据 DragonDisplayCase.cs:143-160）。
- 取出物品后剪影恢复、进度随之减少，没有不可逆的锁定（据 DragonDisplayCase.cs:58-66、132-161）。
- 陈列盒没有升级逻辑，也没有像收藏柜那样的材料投喂回调；它只是一次性买断的展示容器（据 DragonDisplayCase.cs:21-102，对照 DragonCase.cs:41-70）。
- 盒内没有额外的全局过滤，准入完全由九个格位各自负责（据 DragonDisplayCase.cs:37-43、81-83）。

## 九格对照

| 格位 | 型号 | 格子尺寸 | 来源 |
| --- | --- | --- | --- |
| Ⅰ | fantasy_dragon_1 | 3×4 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 16 行 |
| Ⅱ | fantasy_dragon_2 | 3×5 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 17 行 |
| Ⅲ | fantasy_dragon_3 | 3×6 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 18 行 |
| Ⅳ | fantasy_dragon_4 | 2×6 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 19 行 |
| Ⅴ | fantasy_dragon_5 | 2×4 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 20 行 |
| Ⅵ | fantasy_dragon_6 | 1×6 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 21 行 |
| Ⅶ | fantasy_dragon_7 | 2×3 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 22 行 |
| Ⅷ | fantasy_dragon_8 | 2×4 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 23 行 |
| Ⅸ | fantasy_dragon_9 | 2×4 | 据 DragonDisplayCase.cs:13-15；尺寸同 物品标签价格.csv 第 24 行 |

## 操作步骤

1. 在杰克逊博士处买下幻龙陈列盒，售价 300（据 README 第 13 行；价格据 DragonDisplayCase.cs:98）。
2. 把某一型的幻龙拖进编号对应的格子；放错型号不会被接收（据 DragonDisplayCase.cs:37-43）。
3. 空格里能看到该格的剪影，放入后剪影消失，用来确认这一格已经收好（据 DragonDisplayCase.cs:49-57）。
4. 重复到九格集齐，悬浮提示会从「X/9 种」变成「9/9 种」（据 DragonDisplayCase.cs:163-169）。
5. 想换品质或取出重摆，直接拿走格内物品即可，剪影会回来（据 DragonDisplayCase.cs:58-66）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 陈列盒售价 | 300 | 否 | 据 DragonDisplayCase.cs:98 |
| 陈列盒尺寸 | 4×3 | 否 | 据数据 probably_adult_goods.json 的 dragon_display_case 条目（嵌入贴图 192×144，每格 48px） |
| 格位数量 | 9 | 否 | 据 DragonDisplayCase.cs:11 |
| 面板排列 | 一行九格 | 否 | 据 DragonDisplayCase.cs:81 |
| 单格准入判定 | 物品 id 必须等于该格型号 | 否 | 据 DragonDisplayCase.cs:43 |
| 允许的品质 | 任意 | 否 | 据 DragonDisplayCase.cs:43；文案见 ProbablyAdultGoods.Localization.zh.csv:173 |
| 收集进度显示 | X/9 种 | 否 | 据 DragonDisplayCase.cs:167 |
| 计数方式 | 按型号去重 | 否 | 据 DragonDisplayCase.cs:143-160 |
| 空槽占位图 | dragon_slot_1 至 dragon_slot_9 | 否 | 据 DragonDisplayCase.cs:9、106 |
| 陈列盒持有上限 | 1（范围 1~5） | 是，模组设置 max_display_cases | 据 ModEntry.cs:29；文案见 ProbablyAdultGoods.Localization.zh.csv:176-177 |
| 自动上架条件 | 已持有数小于上限，且前台没有陈列盒 | 否 | 据 ShowcaseClients.cs:53-62 |

> 每条数值都注明出处。九格各自的格子尺寸见上一节，来源同为 DragonDisplayCase.cs:13-15。陈列盒不提供任何可调数值；唯一的模组设置是持有上限。

## 相关物品

- [[dragon_display_case]] —— 陈列盒本体，九格各收一种幻龙
- [[fantasy_dragon_1]] —— 幻龙Ⅰ型，放入第 1 格
- [[fantasy_dragon_2]] —— 幻龙Ⅱ型，放入第 2 格
- [[fantasy_dragon_3]] —— 幻龙Ⅲ型，放入第 3 格
- [[fantasy_dragon_4]] —— 幻龙Ⅳ型，放入第 4 格
- [[fantasy_dragon_5]] —— 幻龙Ⅴ型，放入第 5 格
- [[fantasy_dragon_6]] —— 幻龙Ⅵ型，放入第 6 格
- [[fantasy_dragon_7]] —— 幻龙Ⅶ型，放入第 7 格
- [[fantasy_dragon_8]] —— 幻龙Ⅷ型，放入第 8 格
- [[fantasy_dragon_9]] —— 幻龙Ⅸ型，放入第 9 格
- [[dragon_collection_case]] —— 可升级的成人用品收藏柜，与陈列盒用途不同

## 相关页面

- [可升级收藏柜](ag-collection.html) —— 同系列的另一件容器，走材料升级路线
- [商店扩展与招牌客人](ag-store-sign.html) —— 陈列盒的进货来源与店铺客人循环
- [可能是成人用品](../mods/probably_adult_goods.html) —— 返回 mod 导航页
- [物品检索器](../search.html) —— 按 id 或名称查本 mod 的物品
