---
title: 集成农场
mod: agri_expansion
---

*适用版本：深空当铺／可能是牧场物语（agri_expansion）v2.0.12*

集成农场是这个 mod 的中枢系统：一台占 8×10 格的废弃农场主机，把水培种植、种子库、物资仓、水处理、供电与养殖区接成一套，每晚结算一次。它不替代游戏本体的水培与水电动线，而是把清空的设备永久收进主机，用终端等级和投入数量决定能同时照管多少区域。

## 触发条件

- 触发时机：每晚一次，主机物品的 `onCycleEndLate` 结算钩子调用一次夜间运行（据 AgriFarmMachine.cs:152-155）；同一天不会重复结算（据 AgriFarm.cs:3596-3600）。
- 前置条件一：终端必须修到Ⅰ级，否则整台主机不运行，也不能接入设备（据 AgriFarm.cs:2256-2262、AgriFarm.cs:3592）。
- 前置条件二：先拿到主机。埃诺莉会以 10000 信用点转让一台，要求店内腾出 8×10 的空位（据 AgriFarmAccess.cs:330-358）；选择开局「真正的水培农场主」则直接带着主机与一批启动物资开始（据 AgriFarmAccess.cs:82-99）。
- 前置条件三：主机要有电。终端Ⅰ级修好后自带 100 点储电位置，但电量要自己充（据 AgriFarmRules.cs:21、AgriFarmHandbookText.cs:8）。
- 概率与判定：终端Ⅳ级起，播种时有三成机会优选性状（据 AgriFarmRules.cs:113-120）；集水器的产量与水质、净水器的处理量都随水资源档位变化（据 AgriFarm.cs:289-318）。缺水、缺电、缺饲料或仓位满时，相关区域保护待机，不会继续生长或恶化（据 AgriFarmHandbookText.cs:19）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 提交修复材料 | 把终端下一级缺的材料放进共用物品栏，按提交；可以分多次送，用不上的会留下 | 修复进度按材料种类分别累计（据 AgriFarm.cs:2177-2211） |
| 2. 集成设备 | 清空设备内的物品、液体与外接模组后放入共用物品栏，按「集成共用物品栏的设备」 | 接入后永久属于农场，取不回来（据 AgriFarm.cs:2256-2402、AgriFarmHandbookText.cs:7） |
| 3. 夜间开机 | 先按充能器、能量阵列、增殖器结算当日发电，再扣主机自身 2 点电 | 主机没电则全部区域保护待机（据 AgriFarm.cs:3612-3617） |
| 4. 水处理 | 集水器造水，净水器按「待净化→目标」水质除杂，水箱只添容量 | 水库满或电力不足时对应机器待机（据 AgriFarm.cs:5911-6011） |
| 5. 种植 | 按终端上限启用种植区，按优先级逐块补水、耗电、推进生长并收获 | 收成进物资仓，种子回种子库（据 AgriFarm.cs:3622-3628、AgriFarm.cs:3417-3526） |
| 6. 养殖 | 养殖区按各自供水、饲料与电力运行，产出奶、蛋、毛或肉 | 接自动屠宰机后各区才能设屠宰条件（据 AgriFarm.cs:2387-2396、AgriFarmHandbookText.cs:15） |
| 7. 回收与记录 | 终端Ⅱ级起可自动回收多余种子；可选压缩粪便；当天结果写进日志 | 日志保留最近七次运行（据 AgriFarm.cs:3631-3634、AgriFarm.cs:3667） |

规则要点：

- 终端等级是总开关：Ⅰ到Ⅴ级分别能同时照管 4、8、12、18、24 块种植区，接入更多水培只会多出待命区（据 AgriFarmRules.cs:25、AgriFarmHandbookText.cs:9）。
- 其他模块按「接入的同类设备数量」自动升档，水、电用 1/4/8/16/32 台为门槛，仓储用 1/2/4/8/16 份为门槛（据 AgriFarmRules.cs:27-31）。
- 终端Ⅲ级起可代管培养液矿物质，Ⅳ级播种优选 30%，Ⅴ级可种超科技作物（据 AgriFarm.cs:3470-3473、AgriFarmRules.cs:113-120、AgriFarm.cs:2166-2169）。
- 电费按运行顺序累计扣：先主机，再水处理、种植、养殖；节能按档次降低每台机器的耗电，取整后最低 1 点（据 AgriFarm.cs:3619-3630、AgriFarmRules.cs:104-111）。
- 每种水质分开存放；给种植区补水一次只取一档，首选不够时换一档够用的，不混几档凑满（据 AgriFarmHandbookText.cs:12）。
- 仓满会同时暂停采收与屠宰；把货取到共用物品栏还不算腾空，共用物品栏也要清掉（据 AgriFarmHandbookText.cs:19）。
- 物资仓按件计数，保留品质与新鲜度，但食物照常变质，不是冷库（据 AgriFarmHandbookText.cs:14）。
- 拆除养殖区不返还机器、扩建材料或区内物品，拆前先把活物与可移动物取出（据 AgriFarmHandbookText.cs:16）。
- 主机默认占 8×10 格；开启 `compact_farm_mainframe` 配置后缩成 4×5，关闭时若原位置放不下会先保持紧凑并提示（据 AgriFarmFootprint.cs:19-33、AgriFarmFootprint.cs:76-84）。
- 集成鱼池的鱼粪会直接回收为主机矿物质储量，不再需要原来的过滤件；独立的过滤器待净化水箱仍可手动灌水净化（据 AgriFarmHandbookText.cs:16、AgriFarm.cs:376-391）。

## 操作步骤

1. 在店内腾出 8×10 的空位，向埃诺莉支付 10000 信用点接手主机；或直接用「真正的水培农场主」开局。
2. 打开主机，先看「终端」页缺哪几种材料：Ⅰ级要电子元件（普通）3、线缆 3、废金属 6、3D 打印耗材 3（据 AgriFarmHandbookText.cs:8）。
3. 把材料放进底部的共用物品栏，按「提交修复材料」；分几次送也会累计。
4. 终端Ⅰ级修好后，把清空的水培系统、水箱、集水器、净水器、充能器、能量阵列、电池、鼠笼、循环水养殖系统或空储藏设备放进共用物品栏，在「总览」按集成。
5. 到「种植」页打开种植区、放种子并确认本区已开启；到「养殖」页放入动物并检查喂食器与供水。
6. 睡前看「电力」页的发电与耗电明细，按需补电池、电浆草叶或水；第二天看「日志」确认收成与停机原因。

注意事项：

- 共用物品栏不是仓库，东西放在里面不算已经交给农场，必须按对应的提交或集成按钮（据 AgriFarmHandbookText.cs:7）。
- 设备接入前一定要清空内部物品、液体与外接模组；带液体的水箱会被拒绝（据 AgriFarm.cs:2306-2309）。
- 充电池和拆电池是两件事：只想转电量就按「从电池转移电量」，电池会还给你；集成电池才会永久增加储电上限（据 AgriFarmHandbookText.cs:13）。
- 终端修复的最后一档要的是超科技电子元件、管制化学品、最高品质金属锭与储藏区扩建套件，普通金属锭不接收（据 AgriFarm.cs:2145-2161、AgriFarmHandbookText.cs:8）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 主机转让价 | 10000 信用点 | 否 | 据 AgriFarmAccess.cs:330-358 |
| 主机物品价值 | 10000 | 否 | 据 AgriFarmRules.cs:7 |
| 开局供货目标 | 3000 信用点 | 否 | 据 AgriEleanorRules.cs:7 |
| 主机占格 | 8×10（紧凑 4×5） | 是，`compact_farm_mainframe` | 据 AgriFarmFootprint.cs:19-33 |
| 终端最高等级 | Ⅴ | 否 | 据 AgriFarmRules.cs:90-93 |
| 终端各级修复材料 | Ⅰ 3/3/6/3；Ⅱ 6×4；Ⅲ 12×4；Ⅳ 24×4；Ⅴ 4×4 | 否 | 据 AgriFarmRules.cs:53-60 |
| 终端可启用种植区 | 4 / 8 / 12 / 18 / 24 块 | 随终端等级 | 据 AgriFarmRules.cs:25 |
| 水、电设备档位门槛 | 1 / 4 / 8 / 16 / 32 台 | 否 | 据 AgriFarmRules.cs:27 |
| 仓储档位门槛 | 1 / 2 / 4 / 8 / 16 份 | 否 | 据 AgriFarmRules.cs:31 |
| 终端修好后的基础水容量 | 10 L | 否 | 据 AgriFarmRules.cs:19、AgriFarmRules.cs:71-74 |
| 水资源档位附加容量 | 10 / 20 / 30 / 40 / 50 L | 随档位 | 据 AgriFarmRules.cs:33 |
| 终端修好后的基础储电 | 100 | 否 | 据 AgriFarmRules.cs:21、AgriFarmRules.cs:76-79 |
| 电力档位附加容量 | 100 / 250 / 500 / 1000 / 2000 | 随档位 | 据 AgriFarmRules.cs:35 |
| 每日发电 | 充能器 10、能量阵列 15、增殖器 4 | 随设备与商用供电 | 据 AgriFarmRules.cs:122-125、AgriFarmHandbookText.cs:13 |
| 商用供电倍率 | 前两项翻倍，增殖器不变 | 随科技解锁 | 据 AgriFarmRules.cs:122-125 |
| 电力节能 | 0% / 0% / 10% / 20% / 30% / 50% | 随电力档位 | 据 AgriFarmRules.cs:37 |
| 电池可永久扩容上限 | 10000 | 否 | 据 AgriFarmRules.cs:15、AgriFarmRules.cs:127-134 |
| 主机自身耗电 | 每日 2 | 否 | 据 AgriFarm.cs:3613 |
| 集水器产量 | 每台每日 850 mL | 随水资源档位 | 据 AgriFarm.cs:318 |
| 净水回收矿物质 | 每 15 mL 折 1 片营养片 | 否 | 据 AgriFarm.cs:181、AgriFarm.cs:4682 |
| 物资仓容量 | 100 / 600 / 2100 / 5100 / 15100 / 100000 件 | 随仓储投入数量 | 据 FarmAnimalUpgradeRules.cs:62-65 |
| 每种种子保留数量 | 6 颗 | 是，0–20 | 据 AgriFarmMachine.cs:117、AgriFarm.cs:4272 |
| 多余种子换营养片 | 6 颗换 1 片 | 否 | 据 AgriFarmRules.cs:17 |
| 动物粪便换营养片 | 10 件换 1 片 | 否 | 据 AgriFarmResourceRules.cs:9 |
| 种植档位性能与质量加成 | 0% / 20% / 50% / 100% / 200% | 随种植档位 | 据 AgriFarmRules.cs:29、AgriFarmRules.cs:41 |
| 种植区默认补水比例 | 10% | 是 | 据 AgriFarmHandbookText.cs:10、AgriFarmHandbookText.cs:18 |
| 终端Ⅳ播种优选几率 | 30% | 随终端等级 | 据 AgriFarmRules.cs:113-120 |
| 养殖区上限 | 12 区 | 否 | 据 FarmAnimalUpgradeRules.cs:7 |
| 单区格数上限 | 96 / 192 / 384 格 | 随养殖档位 | 据 FarmAnimalUpgradeRules.cs:9-11 |
| 单锭扩建格数 | 鼠笼 +10 格，鱼池 +8 格 | 否 | 据 AgriFarmResourceRules.cs:24 |
| 养殖档位生长加成 | 0% / 15% / 30% / 50% / 100% | 随养殖档位 | 据 FarmAnimalUpgradeRules.cs:15 |
| 日志保留 | 最近 7 次运行 | 否 | 据 AgriFarm.cs:3667 |

## 相关物品

- [[agri_integrated_farm]] —— 废弃农场主机，整套系统的本体，也是七个分页与日志的入口。
- [[agri_integrated_farm_manual]] —— 集成农场操作手册，载有修复、接线、水电与各分页的完整说明。
- [[agri_farm_handbook]] —— 农场使用手册，以前任农场主的口吻分章讲解同一套流程。
- [[agri_super_hydroponic]] —— 超科技水培系统，终端Ⅴ级时可接入主机种超科技作物。

## 相关页面

- [种植与作物](agri-crops.html) —— 种子、作物参数与集成农场里的种植区规则。
- [牲畜与养殖](agri-livestock.html) —— 三种动物、养殖区、挤奶与屠宰条件。
- [深空当铺／可能是牧场物语](../mods/agri_expansion.html) —— mod 导航页，其余机制线与物品从这里进入。
