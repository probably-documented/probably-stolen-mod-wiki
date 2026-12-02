---
title: '制造与打印'
mod: deep_space_armory
---

*适用版本: 深空前线：可能是铁血工造(deep_space_armory) v1.5.5*

三台可搬动的制造机器分担枪械、配件与弹药: 便携数控机床按芯片直接出枪或升阶, 配件制造机批量出配件与零件, 灌装机把空弹匣灌满. 芯片的枪系决定能选哪些目标, 机器每晚只推进一个循环, 所以要通电、要等夜.

## 触发条件

- 触发时机: 把芯片放进「芯片」格, 点「选择目标」挑一条配方, 材料放进「材料」格, 再点「开始」(据 MachineController.cs:482-557).
- 前置条件: 芯片必须与所选目标同一枪系; 部分配方还要机器身上有对应的模组标签(据 MachineController.cs:580-594).
- 前置条件: 材料按批量倍数扣, 升级配方要求「旧枪」格里有指定的上一阶枪(据 MachineController.cs:599-622).
- 概率与判定: 开工那一步没有随机; 随机只出现在成品品质上, 由机器模组决定, 范围 -40% 到 +40%(据 MachineController.cs:1190-1214).
- 例外: 灌装机没有芯片格, 也不限口径, 只认空弹匣自带的装填目标(据 MachineController.cs:157-169; 据 MachineController.cs:188-191; 据 MachineController.cs:270-280).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 插芯片 | 芯片进「芯片」格后刷新可选目标; 机床与配件机也接受原版打印芯片 | 灌装机没有芯片格(据 MachineController.cs:251-269) |
| 2. 选目标 | 按芯片枪系列出枪械配方, 再附加四个零件配方 | 黑市芯片额外带上民用枪(据 MachineRecipes.cs:39-62) |
| 3. 备料 | 材料进 12×8 的格子, 按批量倍数扣 | 产出区 10×6, 储存区 6×6(据 MachineController.cs:143-145) |
| 4. 校验 | 依次检查芯片匹配、模组标签、旧枪是否对号、材料是否够 | 任一项不过就只改状态栏, 不扣料(据 MachineController.cs:559-622) |
| 5. 开工 | 锁住芯片(机床还锁模组), 工作量 = 单件工作量 × 批量 | 批量只有配件机可调 1 到 3(据 MachineController.cs:170-181; 据 MachineController.cs:599-600) |
| 6. 夜间推进 | 每个循环先看电力, 再扣电、推进一个循环 | 没电就当晚不推进(据 MachineController.cs:863-881) |
| 7. 结算 | 按任务类型生成枪、物品或整批弹药, 再依次塞进产出区、储存区、后柜台、店内库存、前柜台 | 都放不下就丢弃并写日志(据 MachineController.cs:896-997) |
| 8. 品质 | 成品按机器品质比例放大基础数值, 并统一置为全新状态 | 品质只作用于带 `ADV_GUN_TAG` 的枪(据 MachineController.cs:1216-1235) |

规则要点:

- 机床只做一把一批; 配件机可 1 到 3 批; 灌装机把进料格里能灌的空匣一次算完, 上限 24 个(据 MachineController.cs:599; 据 MachineController.cs:715-756).
- 灌装机一次最多扫 24 个空弹匣, 工作量是这些匣的装填工作量之和(据 MachineController.cs:708-757).
- 灌装机没有「普通/穿甲」随机, 而是由面板上的单选决定整批灌成哪种; 没有穿甲版的匣会提示切回普通(据 MachineController.cs:157-169; 据 MachineController.cs:444-450).
- 机器品质比例: 机床 1, 配件机与灌装机 3; 模组的总品质百分比要除以这个比例(据 MachineController.cs:229-232; 据 MachineController.cs:1198-1207).
- 带 `NoRecipe` 的枪不出现在任何芯片配方里, 只能从盲盒与商人库存拿到(据 MachineRecipes.cs:42; 据 GunsContent.cs:816; 据 GunsContent.cs:948).
- 升阶会先卸载旧枪配件, 卸不下来就报「配件无法卸下」; 成功则销毁旧枪、生成新枪(据 MachineController.cs:623-636).
- 三台机器都打成 MACHINE 类型, 接了原版机器的提示、维修与模块系统; 机床与配件机还带金属打印与 CNC 模组标签(据 MachineController.cs:214-226).
- 芯片本身带 `GW_CHIP_TAG`, 并把枪系写进 `GW_CHIP_SERIES`; 没有枪系的原版打印芯片仍可在机床上跑, 配件机的配方表则要求芯片带枪系(据 ChipItems.cs:39-48; 据 MachineRecipes.cs:23-62; 据 MachineRecipes.cs:64-71).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 便携数控机床价格 / 占格 | 620 / 4×5 | 否 | 据 MachinesContent.cs:18-22 |
| 便携数控机床电力档 / 速度 | 12 / 50 | 速度由模组调整 | 据 MachinesContent.cs:19-20 |
| 配件制造机价格 / 占格 | 400 / 4×4 | 否 | 据 MachinesContent.cs:29-33 |
| 配件制造机电力档 / 速度 | 10 / 60 | 否 | 据 MachinesContent.cs:30-31 |
| 灌装机价格 / 占格 | 600 / 3×4 | 否 | 据 MachinesContent.cs:40-44 |
| 灌装机电力档 / 速度 | 9 / 60 | 否 | 据 MachinesContent.cs:41-42 |
| 材料区 / 产出区 | 12×8 / 10×6 | 否 | 据 MachineController.cs:143-144 |
| 储存区 / 模组区 | 6×6 / 7 格 | 否 | 据 MachineController.cs:145-146 |
| 批量上限 | 3 批(仅配件机) | 否 | 据 MachineController.cs:172-181 |
| 灌装单次上限 | 24 个空弹匣 | 否 | 据 MachineController.cs:752 |
| 品质范围 | -40% 到 +40% | 只有机床能插模组 | 据 MachineController.cs:1208-1213; 据 MachineController.cs:184-187 |
| 机床品质比例 | 1 | 否 | 据 MachineController.cs:231 |
| 配件机/灌装机品质比例 | 3 | 否 | 据 MachineController.cs:231 |
| 民用芯片价格 | 200 | 否 | 据 ChipsContent.cs:19 |
| 黑市芯片价格 | 300 | 否 | 据 ChipsContent.cs:27 |
| 治安部 / 革命军芯片价格 | 0(不直接出售) | 否 | 据 ChipsContent.cs:35; 据 ChipsContent.cs:43 |
| 单个枪械配方工作量 | 60 到 190 | 否 | 据 GunsContent.cs:145; 据 GunsContent.cs:788 |
| 枪械零件配方 | 1 金属锭 → 3 个枪械零件, 工作量 40 | 否 | 据 MachineRecipes.cs:93-104 |

### 每个枪系能做什么

| 芯片 | 枪械配方 | 配件配方 | 可灌口径 | 来源 |
| --- | --- | --- | --- | --- |
| 民用 | 2 把(92 式、格洛克 18) | 5 条民用配件 + 枪械零件 | 9mm、.45 | 据 MachineRecipes.cs:42; 据 MachineRecipes.cs:79; 据 MachineRecipes.cs:112-118 |
| 黑市 | 4 把(2 把黑市 + 2 把民用) | 5 条民用配件 + 枪械零件 | 9mm、.45 | 据 MachineRecipes.cs:42; 据 MachineRecipes.cs:79; 据 MachineRecipes.cs:112-118 |
| 治安部 | 20 把 | 6 条治安部配件 + 枪械零件 | 5.56×45、7.62×51 | 据 MachineRecipes.cs:39-46; 据 MachineRecipes.cs:76-92; 据 MachineRecipes.cs:119-124 |
| 革命军 | 16 把 | 1 条革命军配件 + 枪械零件 | 5.45×39、7.62×39、7.62×51、9×39 | 据 MachineRecipes.cs:39-46; 据 MachineRecipes.cs:76-92; 据 MachineRecipes.cs:125-130 |

- 四条枪系之外的零件配方对所有芯片都生效, 所以任何芯片都能做四个零件(据 MachineRecipes.cs:48-60).
- 配件制造成品数不一: 民用小件多为 4 个, 治安部消音器与红点 2 个, 10mm 加长匣 1 个(据 AttachmentRecipes.cs:22-136).
- 配件表里还带 22 与 10mm 的弹匣改装件, 这些走配件机, 不在灌装机的口径表里(据 AttachmentRecipes.cs:54-70; 据 MachineRecipes.cs:136-153).
- 治安部芯片与革命军芯片不在前哨站出售, 靠委托与剧情拿(据 README.txt:294-295; 据 README.txt:144).

## 相关物品

- [[gw_chip_civil]] —— 起点芯片, 决定机床只能出民用线.
- [[gw_chip_blackmarket]] —— 黑市芯片, 除黑市枪外还能做民用枪.
- [[gw_chip_security]] —— 治安部芯片, 20 把枪的主力产品线.
- [[gw_chip_revolution]] —— 革命军芯片, 补上 9×39 一整套.
- [[gw_chip_ironblood_1]] —— 铁血工造一级权限芯片, 作用等同民用芯片.
- [[gw_chip_ironblood_2]] —— 铁血工造二级权限芯片, 作用等同黑市芯片.
- [[gw_machine_cnc]] —— 便携数控机床, 出枪与升阶都在这里.
- [[gw_machine_parts]] —— 配件制造机, 唯一能开 2 到 3 批的机器.
- [[gw_machine_ammo]] —— 灌装机, 不收芯片, 只灌空匣.
- [[gw_part_precision]] —— 高精组件, 高阶枪的通用材料.
- [[gw_part_security]] —— 治安部武器零件, 一次出 2 个.
- [[gw_part_rebel]] —— 革命军武器零件, 一次出 2 个.
- [[gw_part_ic]] —— 集成电路, 精密枪与配件都要用.
- [[gw_mag_556_full]] —— 5.56 满匣, 灌装机的典型产出.

## 相关页面

- [枪械、弹匣与配件](ds-armory-guns.html) —— 六项数值、口径与配件槽的规则.
- [军备箱、盲盒与收藏](ds-armory-loot.html) —— 配方外的枪从哪来, 箱子怎么开.
- [铁血工造与人形来访](ds-armory-visitors.html) —— 权限芯片与芯片委托的来源.
- [深空前线：可能是铁血工造](../mods/deep_space_armory.html) —— mod 导航页.
