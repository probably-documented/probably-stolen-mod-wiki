---
title: 口嚼酒酿造
mod: red_light_district
---
*适用版本：红灯区（red_light_district）v1.0.0（据 manifest.xml 的 `<ModVersion>`；安装目录名为 RedLightDistrict_v1.1.0）*

口嚼酒酿造是红灯区里一条从稻米走到成酒的独立产线：让带「处」标签的人才把稻米嚼成曲，得到口嚼酒酵母；把酵母投进装了足够水的空酒瓶，接管游戏本体的发酵流程，两天后收获一瓶「圣地之酒」。整条链不改动本体酿酒，只在酒瓶里出现本 mod 的酵母时介入（据 KuchikamiWine.cs:964-1083）。人才的属性与「处」标签见[人才系统](rld-talent.html)，稻米的主要来源是[弹珠小游戏](rld-ball.html)。

## 触发条件

- 触发时机：制曲发生在把稻米拖到人才身上的那一刻（据 TalentTarget.cs:1983-1985）；发酵发生在对酒瓶执行「开始发酵」时被本 mod 的前缀截获（据 KuchikamiWine.cs:964-983、TalentPatches.cs:1479-1484）；收获由每日结束/开始、读档的扫查以及每瓶自带的驱动共同推进（据 KuchikamiWine.cs:1211-1245、KuchikamiWineDriver.cs:24-100）。
- 前置条件：制曲要求目标人才带「处」标签，且稻米是游戏本体的 `be_rice_fruit` 或本 mod 的 `rld_rice_grain`（据 KuchikamiWine.cs:645-660、668-682）；发酵要求物品是本体酒瓶 `wine_bottle`、瓶子处于空瓶状态（`WINE_CONTAINER_STATE` 为 0）、瓶内已有本 mod 的酵母、且装水不少于 749 ml（据 KuchikamiWine.cs:972-1009）。
- 概率与判定：制曲不掷骰，只看「处」标签；唯一的分支是酵母放不下时被丢弃。稻米本身在弹珠小游戏里是随机携带物：除 BOSS 外的敌人有 2% 概率改带本 mod 的稻米（据 BallMinigame.cs:1787），BOSS 的 17 项物品池里也有稻米（据 BallMinigame.cs:612-615）。成酒的酒标档位由装瓶时的水质决定（据 KuchikamiWine.cs:862-920）。

## 操作步骤

1. 备米：准备一份稻米。弹珠小游戏里敌人有概率携带（据 BallMinigame.cs:1787、612-615），游戏本体的稻米 `be_rice_fruit` 同样可用（据 KuchikamiWine.cs:645-660）。
2. 制曲：把稻米拖到一名带「处」标签的人才身上。成功后消耗 1 份稻米，产出一份 [[rld_kuchikami_yeast]]，优先放回稻米原来的容器，放不下则进仓库或背包（据 KuchikamiWine.cs:694-765、775-816）。人才没有「处」标签会提示拒绝，且稻米不消耗（据 KuchikamiWine.cs:668-682）。
3. 装瓶：往一个空的酒瓶（游戏本体的 `wine_bottle`）里加水，至少 749 ml；再把口嚼酒酵母放进瓶内（据 KuchikamiWine.cs:976-1009）。
4. 发酵：对酒瓶执行「开始发酵」。本 mod 会跳过本体流程，写入发酵标记并抽干瓶里的水，瓶子外观换成发酵中的样子（据 KuchikamiWine.cs:1010-1067）。
5. 等待：经过 2 个游戏日后自动变成 [[rld_shengdi_wine]]，无需再操作（据 KuchikamiWine.cs:1171-1188、KuchikamiWineDriver.cs:75-99）。
6. 取酒：成品占 2×2，可饮用、可陈化，也能直接出售（据 KuchikamiWine.cs:1451-1497、1686-1688）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 口嚼制曲 | 消耗 1 份稻米，生成 1 份口嚼酒酵母 | 只有带「处」标签的人才可以；失败不消耗稻米（据 KuchikamiWine.cs:668-716） |
| 2. 投料 | 空酒瓶 + 瓶内酵母 + 至少 749 ml 水，触发「开始发酵」 | 水不足会红字提示且不启动（据 KuchikamiWine.cs:981-1009） |
| 3. 记录发酵 | 写入起始日、酒标档位、酒质评分、剩余天数，销毁瓶内酵母并抽干水 | 瓶子换成发酵中外观，容器窗口关闭（据 KuchikamiWine.cs:1010-1067） |
| 4. 等待与扫查 | 每日结束/开始/读档各扫一次，另有一瓶一个的驱动每 30 秒查一次 | 起始日为当天 +1，当前日 +1 减起始日满 2 即完成（据 KuchikamiWine.cs:1158-1188、KuchikamiWineDriver.cs:43-94） |
| 5. 出酒 | 完成本体发酵后改造成「圣地之酒」：改名、换图、改价、重设品类与酒质 | 占格从瓶子的原状改为 2×2，并尝试放回原容器（据 KuchikamiWine.cs:1360-1397、1663-1746） |

规则要点：

- 制曲的「处」判定直接用人才的 `HasVirginTag`，不是看外观或情报（据 KuchikamiWine.cs:668）。
- 发酵只认「瓶内有本 mod 的酵母」这一条：酵母靠标签 `RLD_KUCHIKAMI_YEAST` 或 identifier `rld_kuchikami_yeast` 识别，放了酵母的瓶子不会再走本体酿酒（据 KuchikamiWine.cs:619-643、964-983）。
- 酵母已投但水不足 749 ml 时，前缀返回失败，发酵不启动，酵母仍留在瓶里（据 KuchikamiWine.cs:993-1008）。
- 已经成酒的瓶子带 `RLD_SHENGDI_WINE` 标签，再次尝试改造会直接返回，不会重复结算（据 KuchikamiWine.cs:1368-1372）。
- 酵母生成后若所有容器都放不下，会提示「酵母已丢弃」，但稻米已经消耗（据 KuchikamiWine.cs:744-765）。
- 酒标档位在装瓶瞬间按水质定死，之后不再变化；读不到水质时退用显示名判定，再失败则默认第 4 档（据 KuchikamiWine.cs:922-947、1374-1378）。

水质与酒标档位的对应（据 KuchikamiWine.cs:886-907、922-947）：

| 水质（由纯到脏） | 酒标档位 |
| --- | --- |
| 第 0、1 档纯净度 | 5 琼浆玉液 |
| 第 2 档 | 4 臻品窖藏 |
| 第 3 档 | 3 量产酒液 |
| 第 4 档 | 2 手工自酿 |
| 第 5 档 | 1 粗桶劣酿 |

读不到纯净度、退回按显示名判定时：优质水与纯水记 5 档，普通水记 4 档，幽灵水记 3 档，铁锈水记 2 档，沟渠水记 1 档，其余记 4 档（据 KuchikamiWine.cs:922-947）。档位再折算成酒质评分：5 档记 6 分，4 档记 5 分，3 档记 3 分，2 档记 2 分，1 档记 1 分（据 KuchikamiWine.cs:949-962）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 口嚼酒酵母售价 | 30 | 需改源码 | 据 KuchikamiWine.cs:20、489 |
| 口嚼酒酵母占格 | 1×2 | 需改源码 | 据 KuchikamiWine.cs:22-24、508 |
| 口嚼酒酵母酵母力 | 1 | 需改源码 | 据 KuchikamiWine.cs:34、518 |
| 口嚼酒酵母违禁等级 | 1 | 需改源码 | 据 KuchikamiWine.cs:532 |
| 稻米售价 | 30 | 需改源码 | 据 KuchikamiWine.cs:68、567 |
| 稻米占格 | 2×2 | 需改源码 | 据 KuchikamiWine.cs:70-72、586 |
| 稻米热量 | 500 | 需改源码 | 据 KuchikamiWine.cs:82、596 |
| 制曲兑换比 | 1 份稻米换 1 份酵母 | 需改源码 | 据 KuchikamiWine.cs:694-716 |
| 圣地之酒售价 | 100 | 需改源码 | 据 KuchikamiWine.cs:42、1453 |
| 圣地之酒占格 | 2×2 | 需改源码 | 据 KuchikamiWine.cs:44-46、1686 |
| 圣地之酒违禁等级 | 3 | 需改源码 | 据 KuchikamiWine.cs:1482 |
| 圣地之酒可饮用参数 | 8 | 需改源码 | 据 KuchikamiWine.cs:1489 |
| 圣地之酒可陈化参数 | 3 | 需改源码 | 据 KuchikamiWine.cs:1496 |
| 发酵天数 | 2 | 需改源码 | 据 KuchikamiWine.cs:60、1027、1174 |
| 发酵最低水量 | 749 ml | 需改源码 | 据 KuchikamiWine.cs:84、993 |
| 酒质评分映射 | 1/2/3/5/6 分 | 需改源码 | 据 KuchikamiWine.cs:949-962 |
| 发酵驱动扫查间隔 | 30 秒 | 可改，`tune_winescan.txt` 可设 5 至 600 秒 | 据 KuchikamiWine.cs:191、RldTune.cs:17-27 |
| 稻米在弹珠敌人身上的携带概率 | 2% | 需改源码 | 据 BallMinigame.cs:1787（常量 `RICE_DROP_CHANCE` 声明于 :620，实际判定用字面量 0.02） |

> 酵母与酒的最终名称、描述、图标在创建/改造时逐项写入，图标是 mod 内嵌 png（据 KuchikamiWine.cs:475-551、1565-1639）。本体 `WaterFeatureHelper.WATER_PURITIES` 的纯净度阈值属于游戏本体，反编译缓存里没有，具体数值待补充（据 KuchikamiWine.cs:871）。

## 相关物品

- [[rld_rice_grain]] —— 制曲原料，也可直接当食物；弹珠小游戏与本体稻米都能顶替。
- [[rld_kuchikami_yeast]] —— 口嚼制曲的产物，也是启动发酵的唯一钥匙。
- [[rld_shengdi_wine]] —— 成品酒，售价 100，可饮用、可陈化。
- 本体空酒瓶（`wine_bottle`）—— 用来装水投酵母；成品会在这个瓶子上直接改造，因不属于本 mod 物品，不做词条链接。

## 相关页面

- [弹珠小游戏](rld-ball.html) —— 稻米的主要来源，敌人与 BOSS 物品池都会带。
- [人才系统](rld-talent.html) —— 「处」标签的判定与人才的拖拽交互。
- [五个地点房间](rld-rooms.html) —— 人才在店内的安置与夜间结算。
- [红灯区 mod 页](../mods/red_light_district.html) —— 物品与机制的完整目录。
- [物品检索器](../search.html) —— 按名称查稻米、酵母与成酒。
