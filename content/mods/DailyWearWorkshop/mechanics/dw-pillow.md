---
title: 枕头与衣柜
mod: DailyWearWorkshop
---
*适用版本：起飞攻速装（DailyWearWorkshop）v1.1.1（据 manifest.xml 第 6 行）*

给普通枕头套上一件内衣，就得到一件带交易增益的枕头；枕头使用后要等到下一次开门才生效，在当天给卖出价加、购入价减 5% 或 10%。枕头盲盒负责随机开出内衣和普通枕头，折叠衣柜则是能在 7×3 与 6×7 之间变形、内部 25×20 格、可以把内衣叠着放的容器。

## 触发条件

- 使用枕头：右键点击枕头选“使用”，每次消耗 1 件（据 PillowExpansion.cs:111-138、267）。
- 组装：把内衣拖到普通枕头上，或把普通枕头拖到内衣上（据 PillowExpansion.cs:285-300；NewRecipes.cs:41、54-56）。
- 开盲盒：对 [[dwk_pillow_blind_box]] 使用（据 PillowExpansion.cs:157-160、376-435）。
- 展开衣柜：双击折叠状态的衣柜，或右键选“使用”（据 PillowExpansion.cs:234-250；Wardrobes.cs:293-370）。
- 折叠衣柜：右键选“切换”，前提是衣柜已经展开且内部为空（据 PillowExpansion.cs:209-232）。
- 共同前提：物品属于自己、数量至少 1，且不在交易台或商人界面里被锁定（据 PillowExpansion.cs:128-149；Wardrobes.cs:301-306）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 取得 | 盲盒来自丝袜大盗与夜间店铺，万圣节枕头来自南瓜大盗 | 丝袜大盗每次带 2 个盲盒；夜间店铺固定上架 2 个盲盒和 1 个衣柜（据 Visitors.cs:533；QiluoShop.cs:181-183；使用说明.txt 第 49 行） |
| 2. 开盒 | 第一次打开时用随机数决定结果，并把结果写进盒子 | 结果存在物品标签 `dwk_pillow_box_roll_v1` 里，读档重开不会变（据 PillowExpansion.cs:376-390） |
| 3. 组装 | 普通枕头 + 内衣变成对应枕头，保留普通枕头本体并原地变形 | 普通枕头必须单独一张（数量 1），内衣消耗 1 件（据 PillowExpansion.cs:302-357） |
| 4. 使用枕头 | 消耗 1 件，把“待生效增益”设为当前值与枕头增益的较大者 | 不叠加，只有 5% 与 10% 两档（据 PillowExpansion.cs:163-167） |
| 5. 下次开门 | 把待生效增益转成当天生效，并清零待生效值 | 提示文案为“精力充沛：下次开门起……”（据 PillowExpansion.cs:167、479-490） |
| 6. 当天交易 | 卖出价 +增益%、购入价 −增益%，四舍五入 | 购入价最低 1 信用点（据 PillowRules.cs:19-27；BuffUI.cs:59-63） |
| 7. 打烊 | 增益归零，换日也会自动失效 | 想续上要再吃一个枕头（据 PillowExpansion.cs:30-40、492-496） |
| 8. 展开衣柜 | 占格从 7×3 变成 6×7，内部是 25×20 的网格 | 父容器要有 6×7 空位，会自动就近找位置（据 Wardrobes.cs:247、319-333、372-416） |
| 9. 收纳衣物 | 16 种内衣可以互相错开叠放，其它物品只能正常占格 | 叠放按最左列判定，右侧衣物不能压到左侧衣物的最左列（据 Wardrobes.cs:645-708） |
| 10. 折叠 | 清空后从 6×7 变回 7×3 | 内部有物品时会拒绝并提示（据 Wardrobes.cs:313-318） |

规则要点：

- 同一天连吃多个枕头只取最高的那一档，5% 与 10% 不会相加（据 PillowExpansion.cs:165）。
- 增益在“开门”时才结算；在营业中吃枕头，要等下一次开门才生效（据 PillowExpansion.cs:479-490）。
- 买卖修正是对整笔价格按百分比四舍五入，卖出价最低 0，购入价最低 1（据 PillowRules.cs:19-27）。
- 盲盒如果抽中空盒，盒子照样消耗（据 PillowExpansion.cs:421-423）。
- 桌面放不下开出的物品时，盒子与本次结果都会保留，下次再开还是同一结果（据 PillowExpansion.cs:408-418）。
- 万圣节枕头是独立的 10% 枕头，不在 16 种内衣的组装表里，不能用来组合（据 Halloween.cs:42-53、63-65；PillowExpansion.cs:285-300）。
- 折叠状态的衣柜打不开内容；双击和“使用”都是展开，“切换”才是折叠（据 PillowExpansion.cs:189-232、234-250）。
- 展开时如果父容器没有 6×7 的完整空位，会提示清理空间或换更大的仓库（据 Wardrobes.cs:319-333）。
- 衣柜不能查看或放大镜：双击被改成展开，查看界面也被拦掉（据 WardrobeExamine.cs:14-17；WardrobeInspection.cs:8-11）。
- 衣柜收纳只检查物品归自己所有，不能把容器放进它自己里面；衣柜可以嵌套衣柜（据 WardrobeStorage.cs:5-17；使用说明.txt 第 48 行）。
- 卷纸与任意枕头对拖可以挤碳酸代乳，枕头本身不消耗，配方见[厨房制作](dw-kitchen.html)（据 Crafting.cs:200-206、259-262）。

## 盲盒结果

`PillowRules.Roll` 用第一个随机数决定大类，再用第三、第四个随机数在“高增益内衣”和“普通内衣”两组里选一件（据 PillowRules.cs:7-17）。按源码推导的分布如下：

| 结果 | 概率 | 判定 |
| --- | --- | --- |
| 空盒 | 10% | 第一个随机数 < 0.1（据 PillowRules.cs:10-16） |
| 普通枕头 ×1 | 30% | 0.1 ≤ 第一个随机数 < 0.4（据 PillowRules.cs:10-16） |
| 内衣 ×1 | 30% | 0.4 ≤ 第一个随机数 < 0.7（据 PillowRules.cs:11-16） |
| 普通枕头 ×1 + 内衣 ×1 | 30% | 第一个随机数 ≥ 0.7（据 PillowRules.cs:10-16） |

选到内衣时，第三个随机数 < 0.2 会从 5 件 10% 内衣里抽，否则从 11 件 5% 内衣里抽（据 PillowRules.cs:13-14、PillowData.cs:143-150）。折算到每个盲盒：每件 10% 内衣 2.4%，每件 5% 内衣约 4.36%，抽到内衣的总概率 60%。

## 内衣与枕头

16 件内衣各自只能做成一件对应的枕头，增益与价值随款式固定（据 PillowData.cs:21-102）。

| 内衣 | 做成的枕头 | 第二天增益 | 枕头价值 | 来源 |
| --- | --- | --- | --- | --- |
| [[dwk_clothing_white]] 白色 | [[dwk_pillow_white]] 白色枕头 | 5% | 300 | PillowData.cs:55-57 |
| [[dwk_clothing_gem]] 宝石 | [[dwk_pillow_gem]] 宝石枕头 | 5% | 300 | PillowData.cs:58-60 |
| [[dwk_clothing_leopard]] 豹纹 | [[dwk_pillow_leopard]] 豹纹枕头 | 10% | 350 | PillowData.cs:61-63 |
| [[dwk_clothing_dudou]] 肚兜 | [[dwk_pillow_dudou]] 肚兜枕头 | 5% | 300 | PillowData.cs:64-66 |
| [[dwk_clothing_black]] 黑衣 | [[dwk_pillow_black]] 黑衣枕头 | 5% | 300 | PillowData.cs:67-69 |
| [[dwk_clothing_red_cherry]] 红樱 | [[dwk_pillow_red_cherry]] 红樱枕头 | 5% | 300 | PillowData.cs:70-72 |
| [[dwk_clothing_cheerleader]] 拉拉队 | [[dwk_pillow_cheerleader]] 拉拉队枕头 | 10% | 350 | PillowData.cs:73-75 |
| [[dwk_clothing_lace_sleepwear]] 蕾丝睡衣 | [[dwk_pillow_lace_sleepwear]] 蕾丝睡衣枕头 | 5% | 300 | PillowData.cs:76-78 |
| [[dwk_clothing_formal]] 礼装 | [[dwk_pillow_formal]] 礼装枕头 | 10% | 350 | PillowData.cs:79-81 |
| [[dwk_clothing_green_formal]] 绿色礼装 | [[dwk_pillow_green_formal]] 绿色礼装枕头 | 10% | 350 | PillowData.cs:82-84 |
| [[dwk_clothing_ruqun]] 襦裙 | [[dwk_pillow_ruqun]] 襦裙枕头 | 5% | 300 | PillowData.cs:85-87 |
| [[dwk_clothing_sleepwear]] 睡衣 | [[dwk_pillow_sleepwear]] 睡衣枕头 | 5% | 300 | PillowData.cs:88-90 |
| [[dwk_clothing_miko]] 巫女 | [[dwk_pillow_miko]] 巫女枕头 | 5% | 300 | PillowData.cs:91-93 |
| [[dwk_clothing_sportswear]] 运动衣 | [[dwk_pillow_sportswear]] 运动枕头 | 5% | 300 | PillowData.cs:94-96 |
| [[dwk_clothing_pearl]] 珍珠 | [[dwk_pillow_pearl]] 珍珠枕头 | 10% | 350 | PillowData.cs:97-99 |
| [[dwk_clothing_purple_mood]] 紫色心情 | [[dwk_pillow_purple_mood]] 紫色心情枕头 | 5% | 300 | PillowData.cs:100-102 |

## 衣柜

折叠衣柜是一件 7×3 的容器，展开后 6×7，内部固定 25×20 格（据 PillowData.cs:105；Wardrobes.cs:247、286、323）。展开与折叠都要求衣柜可移动；展开还要父容器放得下 6×7，代码会在父容器内就近找空位，找不到就把原因提示出来（据 Wardrobes.cs:301-333、372-416）。

- 折叠状态不能取放内容，双击或“使用”都是展开（据 PillowExpansion.cs:189-250）。
- “切换”只在展开且内部为空时可用，否则提示“衣柜内有物品，清空后才能折叠”（据 PillowExpansion.cs:209-232；Wardrobes.cs:314-318）。
- 衣柜不能查看或放大镜：双击被改成展开，查看界面也被拦掉（据 WardrobeExamine.cs:14-17；WardrobeInspection.cs:8-11）。
- 收纳只要求物品归自己所有，并禁止把容器放进它自己里面；衣柜可以嵌套衣柜（据 WardrobeStorage.cs:5-17；使用说明.txt 第 48 行）。
- 16 种内衣在展开的衣柜里可以互相错开叠放：最左列相同的两件不能重叠，右侧的内衣也不能压到左侧内衣的最左列；其它物品只能占正常格子（据 Wardrobes.cs:645-708）。
- 外观按衣柜里衣物占用的格子数变化：0 格为空、1–134 格一件、135–269 格两件、270–399 格三件、400 格以上是合上的外观（据 PillowRules.cs:29-48）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 普通枕头（[[dwk_pillow_plain]]）价值 | 200 | 否（写死在定义里） | PillowData.cs:53 |
| 内衣价值 | 100 或 150 | 否 | PillowData.cs:21-51 |
| 组装后枕头价值 | 5% 款 300、10% 款 350 | 否 | PillowData.cs:55-102 |
| 枕头交易增益 | 5% 或 10% | 否 | PillowData.cs:55-102 |
| 待生效增益的合并方式 | 取较高值，不叠加 | 否 | PillowExpansion.cs:165 |
| 增益持续时间 | 从下次开门到当天打烊 | 否 | PillowExpansion.cs:479-496 |
| 卖出价修正 | +增益% | 否 | PillowRules.cs:19-27 |
| 购入价修正 | −增益%，最低 1 信用点 | 否 | PillowRules.cs:19-27 |
| 枕头盲盒（[[dwk_pillow_blind_box]]）价值与占格 | 100、2×2 | 否 | PillowData.cs:103 |
| 盲盒空盒概率 | 10% | 否 | PillowRules.cs:10-17 |
| 盲盒内衣档次 | 高增益 20%、普通 80% | 否 | PillowRules.cs:13-14 |
| 高增益内衣件数 | 5 | 否 | PillowData.cs:143-150 |
| 每件 10% 内衣的盲盒概率 | 2.4% | 否 | PillowRules.cs:7-17（推导） |
| 每件 5% 内衣的盲盒概率 | 约 4.36% | 否 | PillowRules.cs:7-17（推导） |
| 万圣节枕头（[[dwk_pillow_halloween]]）价值与增益 | 600、10% | 否 | Halloween.cs:63-65 |
| 折叠衣柜（[[dwk_wardrobe]]）价值 | 750 | 否 | PillowData.cs:105 |
| 衣柜折叠占格 | 7×3 | 否 | PillowData.cs:105；Wardrobes.cs:286 |
| 衣柜展开占格 | 6×7 | 否 | Wardrobes.cs:286、323 |
| 衣柜内部网格 | 25×20 格 | 否 | Wardrobes.cs:247 |
| 衣柜外观阈值 | 135 / 270 / 400 格 | 否 | PillowRules.cs:29-48 |
| 丝袜大盗携带盲盒数 | 2 | 否 | Visitors.cs:533 |
| 夜间店铺上架数 | 盲盒 2、衣柜 1 | 否 | QiluoShop.cs:181-183 |
| 南瓜大盗携带万圣节枕头数 | 1 | 否 | Visitors.cs:540 |

> 盲盒概率一栏是由 `PillowRules.Roll` 的判定分支推导出来的，不是配置项；源码里第二个随机数（`cover`）在判定中没有被使用（据 PillowRules.cs:7-17）。

## 相关物品

- [[dwk_pillow_plain]] 枕头 —— 组合的基底，每件组合用掉一张普通枕头（本体变成成品），价值 200。
- [[dwk_pillow_blind_box]] 枕头盲盒 —— 内衣与普通枕头的主要来源，也可能开出空盒。
- [[dwk_wardrobe]] 折叠衣柜 —— 7×3 / 6×7 变形容器，可叠放内衣、可嵌套衣柜。
- [[dwk_pillow_halloween]] 万圣节枕头 —— 南瓜大盗的限定 10% 枕头，不参与组装。
- [[dwk_clothing_white]] → [[dwk_pillow_white]] —— 组合的最简单例子，16 组对应关系见上表。

## 相关页面

- [鞋袜与交易增益](dw-wear-bonus.html) —— 另一套交易增益：鞋袜组合与 35% 喷雾。
- [厨房制作](dw-kitchen.html) —— 卷纸与枕头合成碳酸代乳的完整配方。
- [起飞攻速装](../mods/DailyWearWorkshop.html) —— 本 mod 的导航页，其余机制与物品总览。
- [物品检索器](../search.html) —— 按名称或物品 ID 查枕头、内衣与衣柜。
