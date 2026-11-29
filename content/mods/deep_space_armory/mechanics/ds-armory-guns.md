---
title: '枪械、弹匣与配件'
mod: deep_space_armory
---

*适用版本: 深空前线：可能是铁血工造(deep_space_armory) v1.5.5*

本 mod 的枪按口径分线, 每把带火力、风格、可靠性、后坐力、人机工效与精准度六项数值; 弹匣按口径与匣数匹配, 配件装在枪托、导轨、枪口、下挂与弹匣槽上. 枪本身不参与射击, 只影响订单判定、tooltip 与估价.

## 触发条件

- 触发时机: mod 载入时逐条注册枪的定义, 第一次取到这把枪时按定义生成物品(据 GunsContent.cs:108-116; 据 GunsContent.cs:123-127).
- 前置条件: 枪的来源是制造机产出(见[制造与打印](ds-armory-craft.html))与盲盒、商人库存; 数据里收录 48 把(现代 33 把 + 古董 15 把)(据 GunsContent.cs:1165-1168; 据 GunsContent.cs:125; 据 EarlyGunsContent.cs:72).
- 概率与判定: 没有随机数, 六项数值由定义直接给出, 再乘品质系数并夹在 0 到 100 之间(据 GunItems.cs:152-157; 据 GunItems.cs:308-311).
- 例外: 定义里带 `Collectible` 的枪不建改装窗口, 只当奢侈品卖(据 GunItems.cs:115-118; 据 GunItems.cs:399-432).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 读定义 | 从 `GunDef` 取口径、六项数值、维修难度、价格、违禁等级与占格 | 定义见 GunDef.cs 的字段表(据 GunDef.cs:11-33) |
| 2. 生成窗口 | 建一个带 8 个槽位的改装窗口 | 5 个具名槽 + 3 个特殊槽(据 GunItems.cs:119) |
| 3. 定数值 | 火力、可靠性、人机工效、精准度乘品质系数, 其余三项原样写入 | 系数按 Grade 取 1.08 / 1.15 / 1.25(据 GunItems.cs:152-157) |
| 4. 挂槽位 | 依次开放枪托、导轨、枪口、弹匣、下挂与三个特殊槽 | 有整体消音器的枪拒绝枪口配件(据 GunItems.cs:158-177; 据 GunItems.cs:381-397) |
| 5. 限制弹匣 | 只能装同口径的弹匣; `NoMagazine` 的枪不开弹匣槽 | 升阶枪限制为加长匣(据 GunItems.cs:165-174; 据 GunItems.cs:359-379) |
| 6. 换贴图 | 装匣、卸匣、换加长匣都会换成对应的枪身图 | 只对表里列出的 10 把枪做贴图切换(据 GunItems.cs:18-108; 据 GunItems.cs:434-454) |
| 7. 进市场 | 标成 WEAPON / FIREARM / 品质类型, 按违禁等级初始化, 设为可出售 | 统一置为全新状态并打上 `ADV_GUN_TAG`(据 GunItems.cs:144-147; 据 GunItems.cs:191-193) |

规则要点:

- 六项数值里被系数影响的是火力、可靠性、人机工效、精准度; 风格、后坐力、维修难度不缩放(据 GunItems.cs:157).
- 手枪且非 HIGHEND 时系数退回 1.0, 所以民用小手枪不会吃到 1.08 的加成(据 GunItems.cs:153-156).
- 品质只有 LOWTECH、MIDLINE、HIGHEND 三档, 同时作为物品类型写到枪上(据 GunItems.cs:146; 据 GunsContent.cs:141).
- 口径名走 Harmony 补丁, 9、4、50、556、545、739、939、762、990001 九个值有本 mod 自己的名字, 其余口径仍用原版名(据 CaliberNamePatch.cs:19-33).
- 现代枪按枪系分组: 民用 2 把、黑市 2 把、治安部 20 把、革命军 16 把; 革命军与黑市枪永远不受枪证限制(据 GunsContent.cs:88-102; 据 GunsContent.cs:1161-1164).
- 源码里还有 7 把现代枪在 `HiddenIds` 里, 不注册也不导出: M1014、KSG、DP12、KS23、AA12、M700、THUNDER(据 GunsContent.cs:104; 据 GunsContent.cs:1165-1168). 所以 README 说的 55 把里有 7 把当前拿不到.
- 古董枪走另一套: 15 把里除柯尔特单动、温彻斯特 1873 与 BFG 9000 外都是 `Collectible`, 只按奢侈品估价, 不建改装窗口(据 EarlyGunsContent.cs:72-403; 据 GunItems.cs:423-425).
- 枪的 flavor 文字会自动写出兼容弹匣与扩容弹匣的名字(据 GunItems.cs:313-357).
- 升阶会销毁旧枪并生成新枪, 旧枪上的配件要先卸下来, 卸不下来就开不了工(据 MachineController.cs:603-636).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 单项属性上限 | 100 | 否 | 据 GunItems.cs:308-311 |
| LOWTECH 品质系数 | 1.08 | 否 | 据 GunItems.cs:152 |
| MIDLINE 品质系数 | 1.15 | 否 | 据 GunItems.cs:152 |
| HIGHEND 品质系数 | 1.25 | 否 | 据 GunItems.cs:152 |
| 手枪(非 HIGHEND)系数 | 1.0 | 否 | 据 GunItems.cs:153-156 |
| 具名配件槽 | 枪托、导轨、弹匣、枪口、下挂 | 否 | 据 GunItems.cs:158-174 |
| 特殊槽 | 3 个 | 否 | 据 GunItems.cs:175-177 |
| 枪身占格(例:M1911) | 4×3 | 否 | 据 GunItems.cs:134-137 |
| 枪身占格(例:BFG 9000) | 7×3 | 否 | 据 EarlyGunsContent.cs:395-401 |
| 标准弹匣占格 | 2×2 | 否 | 据 MagItems.cs:21; 据 MagItems.cs:75-79 |
| 加长弹匣占格 | 2×3 | 否 | 据 MagItems.cs:21; 据 MagItems.cs:75-79 |
| 标准空匣价 | 9mm 10、.45 12、其余 20 | 否 | 据 MagContent.cs:131-132; 据 MagContent.cs:145-165 |
| 加长空匣价 | 40 | 否 | 据 MagContent.cs:171-174 |
| 空匣制造工作量 | 25(加长 30) | 否 | 据 MagContent.cs:201 |
| 装填工作量 | 9mm/.45 每盒 10, 其余每盒 20; 加长翻倍 | 否 | 据 MagContent.cs:109-112 |
| M200 的弹匣 | 无弹匣槽 | 否 | 据 GunsContent.cs:789 |
| UMP45 的弹匣 | 只收加长匣 | 否 | 据 GunsContent.cs:948-949; 据 GunItems.cs:359-379 |
| VSS / AS Val 的枪口 | 整体消音, 不收枪口配件 | 否 | 据 GunsContent.cs:838-839; 据 GunsContent.cs:891-892 |

### 口径与弹匣

| 口径值 | 名称 | 每盒发数 | 弹匣档位 | 来源 |
| --- | --- | --- | --- | --- |
| 9 | 9mm | 15 | 标准 / 加长 | 据 MagContent.cs:131; 据 CaliberNamePatch.cs:23 |
| 45 | .45 | 7 | 标准 / 加长 | 据 MagContent.cs:132; 据 CaliberNamePatch.cs:24 |
| 556 | 5.56×45 | 30 | 标准 / 加长 | 据 MagContent.cs:145; 据 CaliberNamePatch.cs:26 |
| 545 | 5.45×39 | 30 | 标准 / 加长 | 据 MagContent.cs:146; 据 CaliberNamePatch.cs:27 |
| 739 | 7.62×39 | 30 | 标准 / 加长 | 据 MagContent.cs:152; 据 CaliberNamePatch.cs:28 |
| 762 | 7.62×51 | 20 | 标准 / 加长 | 据 MagContent.cs:153; 据 CaliberNamePatch.cs:30 |
| 939 | 9×39 | 20 | 只有标准档, 无穿甲版 | 据 MagContent.cs:159; 据 CaliberNamePatch.cs:29 |
| 50 | .50 BMG | 7 | 只有标准档, 弹匣未导出 | 据 MagContent.cs:165; 据 MagContent.cs:100 |
| 990001 | 虚构能量 | 不适用 | 没有对应弹匣, flavor 只写口径名 | 据 CaliberNamePatch.cs:31; 据 GunItems.cs:342-351; 据 EarlyGunsContent.cs:387 |

- 弹匣自身带枪械改装数值: 满匣给正向加成, 加长匣给负向修正, 穿甲匣再换一档; 同时只允许装到同口径的枪上(据 MagItems.cs:81-106).
- 9×39 没有穿甲弹匣, 灌装机切到穿甲模式时会提示换成普通模式(据 MagContent.cs:159; 据 MachineController.cs:760-779).

## 相关物品

- [[gw_gun_type92]] —— 民用线起点, 92 式自动手枪, 唯一能升阶到格洛克 18 的底枪.
- [[gw_gun_m1911]] —— 治安部线起点, 可升阶到沙漠之鹰.
- [[gw_gun_m4a1]] —— 治安部线中段, 也是白烨戈剧情里会收的两把枪之一.
- [[gw_gun_ak74]] —— 革命军线起点, 后续可升到 AK105 / AK103.
- [[gw_gun_winchester1873]] —— 古董名单里数值最高的一档杠杆步枪, 不算收藏品, 有完整的改装槽.
- [[gw_gun_bfg9000]] —— 黑市大武器箱的头奖, 定义值火力 100、价格 3000.
- [[gw_mag_9mm]] —— 9mm 空匣, 灌装后变成已装填弹匣.
- [[gw_mag_9mm_high]] —— 9mm 加长匣, 装上后枪身换成扩容贴图.
- [[gw_mag_9mm_ap]] —— 9mm 穿甲弹匣, 物品类型按弹药处理.
- [[gw_part_precision]] —— 高精组件, 多把枪的升阶材料.

## 相关页面

- [制造与打印](ds-armory-craft.html) —— 枪与弹匣在哪台机器上做出来, 芯片怎么决定产品线.
- [军备箱、盲盒与收藏](ds-armory-loot.html) —— 箱子里必出一把枪, 幸运值还会提高出货品质.
- [铁血工造与人形来访](ds-armory-visitors.html) —— 枪是代理人收购的主要品类之一.
- [深空前线：可能是铁血工造](../mods/deep_space_armory.html) —— mod 导航页.
