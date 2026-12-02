---
title: 模组设置
mod: probably_adult_goods
---
*适用版本:可能是成人用品(probably_adult_goods)v1.1.3(据数据 probably_adult_goods.json 的 version)*

本 mod 在游戏的模组设置里提供四个可调项:收藏柜持有上限、陈列盒持有上限、拾取概率倍率和拾取奇珍开关。前两项决定杰克逊博士最多卖给你几个柜子,后两项决定本 mod 的物品在拾荒里出现得多不多、奇珍会不会出现(据 ModEntry.cs:27-31;文案见 ProbablyAdultGoods.Localization.zh.csv:174-181)。

## 触发条件

- 触发时机:打开游戏的模组设置,选中「可能是成人用品」后即可修改,四项都归在「额外内容」分组下(据 ModEntry.cs:28-31)。
- 前置条件:mod 已启用;设置项在 `Init` 阶段注册,进游戏时就已存在(据 ModEntry.cs:21-33)。
- 生效方式:两个柜子上限在下一次博士补货时生效;拾取倍率与奇珍开关在注册拾取表时读取一次,界面上标注「修改后需重启游戏」,所以要先改设置再重启(据 ShowcaseClients.cs:45-63、LootHooks.cs:22-50、ProbablyAdultGoods.Localization.zh.csv:179、181)。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 注册设置项 | `Init` 里向 `ModConfig` 定义四个键,带默认值、上下限与中英文标签 | 键名分别为 `max_adult_cases`、`max_display_cases`、`loot_multiplier`、`curio_loot`(据 ModEntry.cs:27-31) |
| 2. 玩家修改 | 在模组设置的「额外内容」分组里调数值或开关 | 分组名是代码里写死的「额外内容」,不是本地化键(据 ModEntry.cs:28-31) |
| 3. 柜子上限生效 | 博士的库存上架时,若清单里的收藏柜/陈列盒少于设定上限,且柜台上没有同款,就往柜台补一件 | 只补不删:调低上限不会收走已买的柜子(据 ShowcaseClients.cs:53-62) |
| 4. 拾取倍率生效 | `OnEnable` 调用 `RegisterLoot`,把本 mod 各掉落项的权重乘以倍率 | 倍率在注册时读取,之后改设置要重启(据 ModEntry.cs:46、LootHooks.cs:24-50) |
| 5. 奇珍开关生效 | 开关打开时才注册奇珍拾取表,挂到垃圾场两个分组 | 关闭时奇珍不会出现在拾荒里(据 LootHooks.cs:45-50、ItemCatalog.cs:207) |

规则要点:

- 「收藏柜持有上限」「陈列盒持有上限」的范围都是 1~5,默认 1;这是博士能卖给你的数量,不是柜内的格子数(据 ModEntry.cs:28-29、ProbablyAdultGoods.Localization.zh.csv:175、177)。
- 上限判定只在一处:博士补货时比较清单里已持有的件数,达到上限就不再补;如果柜台上已经摆着一件同款,也不补(据 ShowcaseClients.cs:53-62)。
- 把上限从 5 调回 1 不会删除已经到手的柜子,只是博士不再上架新的(据 ShowcaseClients.cs:55-62)。
- 「拾取概率倍率」乘的是本 mod 掉落项在游戏拾取表里的权重,不是绝对百分比;倍率越高,相对其它物品越容易抽到本 mod 的东西(据 LootHooks.cs:33-50)。
- 倍率范围 0.5~4,默认 1;代码里还有一道兜底,把小于 0.5 的按 0.5、大于 4 的按 4 处理(据 ModEntry.cs:30、LootHooks.cs:25-32)。
- 「拾取奇珍」默认关闭。打开后,紫水晶之心、深渊之花、女仆之尾这类奇珍才会按当期倍率出现在垃圾场拾荒里(据 LootHooks.cs:45-50、ProbablyAdultGoods.ItemCatalog 的 curio 行、ProbablyAdultGoods.Localization.zh.csv:181)。
- 奇珍即使打开开关也不会进商人货架:商人进货和掉落抽样时都显式排除奇珍(据 ItemCatalog.cs:207、324)。
- 本地化里还留着「调试面板按键」「成人用品开发」两条文案(默认 F10),但当前版本源码没有定义对应的设置项,模组设置里看不到它们(据 ProbablyAdultGoods.Localization.zh.csv:154-155、136;ModEntry.cs 全文只有四处 `Define`)。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 收藏柜持有上限 | 1(范围 1~5) | 是,模组设置 | 据 ModEntry.cs:28;文案据 ProbablyAdultGoods.Localization.zh.csv:174-175 |
| 陈列盒持有上限 | 1(范围 1~5) | 是,模组设置 | 据 ModEntry.cs:29;文案据 ProbablyAdultGoods.Localization.zh.csv:176-177 |
| 拾取概率倍率 | 1(范围 0.5~4) | 是,模组设置,需重启 | 据 ModEntry.cs:30;文案据 ProbablyAdultGoods.Localization.zh.csv:178-179 |
| 拾取奇珍 | 关闭 | 是,模组设置,需重启 | 据 ModEntry.cs:31;文案据 ProbablyAdultGoods.Localization.zh.csv:180-181 |
| 设置分组名 | 额外内容 | 否 | 据 ModEntry.cs:28-31 |
| 倍率生效下限 | 0.5 | 否(代码兜底) | 据 LootHooks.cs:25-28 |
| 倍率生效上限 | 4 | 否(代码兜底) | 据 LootHooks.cs:29-32 |
| 垃圾场普通表:假阳具类权重 | 17 | 是,随倍率缩放 | 据 LootHooks.cs:33 |
| 垃圾场普通表:肛塞类权重 | 5 | 是,随倍率缩放 | 据 LootHooks.cs:34 |
| 垃圾场普通表:用过的避孕套权重 | 3.5 | 是,随倍率缩放 | 据 LootHooks.cs:35 |
| 模块通用表:肛塞类权重 | 5 | 是,随倍率缩放 | 据 LootHooks.cs:36 |
| 模块通用表:电动玩具类权重 | 5 | 是,随倍率缩放 | 据 LootHooks.cs:37 |
| 工具表:电动玩具类权重 | 3 | 是,随倍率缩放 | 据 LootHooks.cs:38 |
| 家居表:幻龙类权重 | 1.5 | 是,随倍率缩放 | 据 LootHooks.cs:39 |
| 家居表:倒模类权重 | 2 | 是,随倍率缩放 | 据 LootHooks.cs:40 |
| 家居表:SM 教具类权重 | 1 | 是,随倍率缩放 | 据 LootHooks.cs:41 |
| 家居表:用过的避孕套权重 | 2.5 | 是,随倍率缩放 | 据 LootHooks.cs:42 |
| 垃圾场分组:用过的避孕套组权重 | 5 | 是,随倍率缩放 | 据 LootHooks.cs:44 |
| 垃圾场分组:奇珍组权重(新鲜垃圾) | 4 | 是,随倍率缩放;需先开奇珍 | 据 LootHooks.cs:48-49 |
| 垃圾场分组:奇珍组权重(普通垃圾) | 4 | 是,随倍率缩放;需先开奇珍 | 据 LootHooks.cs:48-49 |
| 上限读取失败时的回退值 | 1 | 否 | 据 ShowcaseClients.cs:53-54 |

> 每条数值都注明出处。掉落表的中文名对应代码里的表名 `junkTable`、`allModuleTable`、`toolTable`、`householdTable`、`dumpingGroundTG`、`dumpingGroundFreshTG`(据 LootHooks.cs:33-49);这些表在游戏里各自对应哪种拾荒容器,待补充。

## 相关物品

- [[dragon_collection_case]] —— 成人用品收藏柜,受「收藏柜持有上限」限制
- [[dragon_display_case]] —— 幻龙陈列盒,受「陈列盒持有上限」限制
- [[sign_adult_goods]] —— 成人用品灯牌,不受这些设置影响,没有灯牌时博士会直接补一块(据 ShowcaseClients.cs:49-52)
- [[Amethyst'Heart]] —— 奇珍之一,只有打开「拾取奇珍」后才可能从拾荒里抽到
- [[Abyss'sFlower]] —— 奇珍之一,同上
- [[Maid'sTail]] —— 奇珍之一,同上

## 相关页面

- [可升级收藏柜](ag-collection.html) —— 柜子的升级路线、材料与容量
- [幻龙陈列盒](ag-dragon.html) —— 九格收集玩法与幻龙的取得
- [商店扩展与招牌客人](ag-store-sign.html) —— 博士的补货、灯牌与客人循环
- [可能是成人用品](../mods/probably_adult_goods.html) —— 返回 mod 导航页
- [物品检索器](../search.html) —— 按 id 或名称查本 mod 的物品
