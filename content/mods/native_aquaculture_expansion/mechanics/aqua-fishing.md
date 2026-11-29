---
title: '捕鱼与养殖(夜间钓点、活鱼箱、养殖缸生态)'
mod: native_aquaculture_expansion
---
*适用版本: Go Fishing! 水产养殖扩展(native_aquaculture_expansion) v0.1.10*

这个拓展在原版水产养殖之上加了一条夜间生产线: 先在王尔德处买下拓展, 再向每三天来访一次的水产供货商买钓竿与活鱼箱, 夜里到钓点抛竿, 鱼获带回店里进养殖缸. 养殖缸的活力由水、电、水质、空间与生态材料共同决定, 深水鱼还要单独准备高压舱与冷却剂.

## 触发条件

- 解锁拓展: 先解锁原版水产养殖 I, 再向王尔德购买「水产养殖拓展」, 基础费用 600; 购买状态随本局存档(据 AquacultureUnlock.cs:8-10、AquacultureUnlock.cs:44).
- 前置: 没买拓展时整套玩法关闭, 原版养殖设备也不会多出生态面板(据 ModEntry.cs:15-25、README 的解锁小节).
- 供货商来访: 解锁后每逢第 1、4、7……天生成顾客时排入队列, 同一天不会重复来(据 AquacultureSupplier.cs:9-25).
- 出海资格: 出门前把钓竿和至少有一格连续空位的活鱼箱放进选中的背包或随身口袋, 夜间地图才会开放浅水钓点; 深海钓点还要求先解锁原版水产养殖 II, 并携带重型深海钓竿与高级保压活鱼箱(据 FishingEquipment.cs:39-61、FishingLocations.cs:36-47、FishingRules.cs:19-26).
- 抛竿次数: 每个钓点每晚 3 次, 浅水每次消耗 1 点钓竿耐久, 深海每次 3 点(据 FishingLocations.cs:11、FishingLocations.cs:63-65、FishingRules.cs:5-7).
- 鱼获判定: 抛竿时先掷 0-99 定下本次结果并写进待领取记录; 放不下时不扣次数也不扣耐久, 当天再抛拿到的还是同一个结果(据 FishingLocations.cs:141、FishingClaims.cs:45-70、FishingClaims.cs:99-123).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 买拓展 | 王尔德处的网络升级「水产养殖拓展」, 600 | 不送装备(据 AquacultureUnlock.cs:44) |
| 2. 备装 | 供货商按三批轮换出售渔具、养殖设备、生态材料与常备物资 | 高级批次要水产养殖 II(据 AquacultureSupplier.cs:27-62) |
| 3. 进钓点 | 钓竿与有空位的活鱼箱随身携带, 夜间地图出现钓点 | 留在店里的不算携带(据 FishingLocations.cs:36-47) |
| 4. 抛竿 | 记下本次消耗 1 或 3 点耐久, 掷 0-99 定鱼获 | 每个钓点每晚最多 3 次(据 FishingLocations.cs:123-147) |
| 5. 入箱入包 | 活鱼优先放进能容纳它的活鱼箱空格, 其他打捞物放进随身空间 | 放不下就销毁本次物品但保留记录(据 FishingLocations.cs:159-190) |
| 6. 返航损耗 | 新捕获的活体在当晚结算一次运输损伤; 海贝与海螺按箱型扣新鲜度 | 同晚不会重复扣(据 DailyTransport.cs:43-74) |
| 7. 入缸 | 活鱼移进原版循环水养殖系统或高压深水养殖舱, 设备上出现「生态」面板 | 面板显示上夜活力(据 TankEcology.cs:33-85) |
| 8. 夜间结算 | 按活力决定成长倍率、繁殖概率与感染概率, 同时结算疾病掉血 | 打开界面不推进, 只在睡觉跨天时算(据 TankEcology.cs:148-216) |
| 9. 高压舱 | 舱内有活体且供电时每晚消耗 1 剂冷却剂 | 空舱或断电不消耗(据 PressureChamber.cs:85-101) |

规则要点:

- 钓竿与活鱼箱都要随身: 只看选中的背包和左右口袋, 放在店里或仓库里不算(据 FishingEquipment.cs:39-61; 据 zh.csv `aq_5e75d60cb8adc898`).
- 活鱼箱只负责运输, 不提供成长、投喂与繁殖条件; 留箱过夜按最大健康的比例持续掉血(据 DailyTransport.cs:76-112; 据 zh.csv `aq_2149f1cb0c63dc06`).
- 活鱼箱的空位必须是能容纳整件捕获物的连续格, 零散空格不算(据 FishingLocations.cs:161-176; 据 zh.csv `aq_27283a63d8ef9cf6`).
- 深海鱼只能从深海钓点获得, 供货商不出售成鱼或鱼苗(据 DeepSpeciesRegistry.cs:9、AquacultureSupplier.cs:61).
- 生态材料同种只算一份: 珊瑚与海藻各 6, 完整海贝与活海螺各 4, 热泉矿石 8 且只在高压舱内生效, 合计封顶 20(据 TankEcology.cs:218-225).
- 活力低于 30 时停止成长与繁殖, 感染概率升到 12%; 同缸已有病鱼再 +25%(据 EcologyRules.cs:29-57).
- 深水鱼放进普通养殖缸会同时吃到适配惩罚与持续掉血; 高压舱没冷却剂也会掉血(据 EcologyRules.cs:14-21、EcologyRules.cs:60-62).
- 原版的捕食、成长、投喂、繁殖与活体取卵规则全部保留, 本拓展只在外面套一层活力与运输规则(据 README 的捕鱼与养殖小节).

### 鱼获一览

浅水钓点(掷 0-99):

| 区间 | 产物 | 概率 |
| --- | --- | --- |
| 0-49 | 原版罗非鱼 | 50% |
| 50-64 | 原版鳗鱼 | 15% |
| 65-79 | [[aq_sea_clam]] | 15% |
| 80-86 | [[aq_coral]] | 7% |
| 87-92 | [[aq_seaweed]] | 6% |
| 93-97 | [[aq_marine_snail]] | 5% |
| 98-99 | 垃圾 | 2% |

(据 FishingLoot.cs:25-49)

深海钓点(掷 0-99):

| 区间 | 产物 | 概率 |
| --- | --- | --- |
| 0-44 | [[aq_abyss_eel]] | 45% |
| 45-74 | [[aq_pressure_sturgeon]] | 30% |
| 75-99 | [[aq_vent_mineral]] | 25% |

(据 FishingLoot.cs:13-24)

### 养殖缸活力

活力的构成(相加后夹在 0-100 之间):

| 项 | 加减 | 来源 |
| --- | --- | --- |
| 基础 | 30 | 据 EcologyRules.cs:9 |
| 健康比例 | 最高 +20 | 据 EcologyRules.cs:9 |
| 饥饿比例 | 最高 +20 | 据 EcologyRules.cs:9 |
| 水量够不够 | 够 +15, 不够 −20 | 据 EcologyRules.cs:9 |
| 供电 | 有电 +10, 断电 −30 | 据 EcologyRules.cs:9 |
| 水质 | 按 5 − 5×废料百分比, 最低 −25 | 据 EcologyRules.cs:9 |
| 生态材料 | 0 到 +20 | 据 EcologyRules.cs:9 |
| 仓位满 | −15 | 据 EcologyRules.cs:10-13 |
| 深水与浅水环境不匹配 | −60 | 据 EcologyRules.cs:14-17 |
| 高压舱缺冷却剂 | −40 | 据 EcologyRules.cs:18-21 |
| 感染 | −25 | 据 EcologyRules.cs:22-25 |

活力分档的效果:

| 活力 | 成长 | 繁殖 | 备注 |
| --- | --- | --- | --- |
| 30 以下 | 停止 | 归零 | 每晚会按 12% 判定感染, 同缸病鱼再加 25% |
| 30-79 | 原速 | 原版概率 | 正常区间 |
| 80 及以上 | ×1.25 | 原版概率 +25% | 取整后封顶 100% |

(据 EcologyRules.cs:29-57)

- 感染鱼不成长也不繁殖, 并且每夜按最大健康的 0.08 额外掉血(据 TankEcology.cs:236-247、EcologyRules.cs:60-62).
- 鱼药只治感染: 用一份立刻清除感染并保护接下来 2 天, 不恢复外伤与饥饿(据 FishMedicine.cs:24-46).

### 高压舱与冷却剂

- 高压深水养殖舱沿用原版循环水养殖系统: 水箱、滤水器、投喂与升级都在, 另加一个冷却剂槽(据 PressureChamber.cs:12-47).
- 水舱默认 10×6 格, 原版的宽高升级继续叠加(据 PressureChamber.cs:74-83).
- 基础耗电 12, 装升级件后以设备显示为准; 每晚在舱内有活体且供电时消耗 1 剂冷却剂(据 PressureChamber.cs:24、PressureChamber.cs:85-101).
- 一瓶冷却剂 5 剂, 已用过的瓶子保留剩余次数; 缺冷却剂时舱内活体每个有效夜晚按最大健康的 0.15 掉血(据 ExtensionItemDirectory.cs:78-84、EcologyRules.cs:60-62).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 拓展解锁费 | 600 | 否, 报价与抵扣沿用原版 | 据 AquacultureUnlock.cs:8-10 |
| 供货商间隔 | 每 3 天, 第 1、4、7……天 | 否 | 据 AquacultureSupplier.cs:14 |
| 设备批次 | 3 批, 未解锁 II 时在 2 批间轮换 | 否 | 据 AquacultureSupplier.cs:29-46 |
| 每钓点每晚抛竿 | 3 次 | 否 | 据 FishingLocations.cs:11 |
| 耐久消耗 | 浅水 1, 深海 3 | 否 | 据 FishingRules.cs:5-7 |
| 钓竿耐久 | 便携 30, 重型 90 | 否 | 据 ExtensionItemDirectory.cs:121 |
| 钓竿售价 | 便携 80, 重型 320 | 否 | 据 ExtensionItemDirectory.cs:114 |
| 活鱼箱格数 | 普通 6×4, 保压 8×4 | 否 | 据 ExtensionItemDirectory.cs:141 |
| 活鱼箱售价 | 普通 95, 保压 260 | 否 | 据 ExtensionItemDirectory.cs:144 |
| 留箱过夜损耗 | 普通箱 10%, 保压箱 5%, 深水鱼在普通箱 20% | 否 | 据 DailyTransport.cs:94 |
| 新海贝与海螺返航新鲜度 | 普通箱 −2, 保压箱 −1 | 否 | 据 DailyTransport.cs:66 |
| 活力分档 | 30 以下停, 30-79 原速, 80 以上 ×1.25 | 否 | 据 EcologyRules.cs:29-39 |
| 繁殖概率 | 30 以下归零, 80 以上原值 +25% | 否 | 据 EcologyRules.cs:42-52 |
| 感染概率 | 活力低于 30 时 12%, 同缸病鱼 +25% | 否 | 据 EcologyRules.cs:55-57 |
| 生态加成上限 | 20 | 否 | 据 TankEcology.cs:218-225 |
| 高压舱基础耗电 | 12 | 会随升级件变化 | 据 PressureChamber.cs:24 |
| 冷却剂 | 每瓶 5 剂, 每夜 1 剂 | 否 | 据 ExtensionItemDirectory.cs:81、PressureChamber.cs:85-101 |
| 高压舱水舱 | 10×6, 可继续扩容 | 否 | 据 PressureChamber.cs:79 |
| 高压舱售价 | 950 | 否 | 据 PressureChamber.cs:20 |
| 鱼药售价 | 35 | 否 | 据 ExtensionItemDirectory.cs:89 |
| 手册售价 | 25 | 否 | 据 AquacultureHandbook.cs:183 |

## 相关物品

- [[aq_fishing_rod]] —— 便携钓竿, 30 点耐久, 浅水每次扣 1 点.
- [[aq_deep_rod]] —— 重型深海钓竿, 90 点耐久, 深海每次扣 3 点.
- [[aq_live_box]] —— 活鱼运输箱, 6×4 格, 过夜按 10% 最大健康掉血.
- [[aq_pressure_live_box]] —— 高级保压活鱼箱, 8×4 格, 深海出行必需.
- [[aq_pressure_chamber]] —— 高压深水养殖舱, 养深水鱼, 需冷却剂.
- [[aq_coolant]] —— 养殖舱冷却剂, 一瓶 5 剂.
- [[aq_fish_medicine]] —— 水产用鱼药, 治感染并保护 2 天.
- [[aq_coral]] / [[aq_seaweed]] —— 各加 6 点生态活力.
- [[aq_sea_clam]] / [[aq_marine_snail]] —— 各加 4 点生态活力, 海贝还能开壳.
- [[aq_vent_mineral]] —— 高压舱专用生态材料, 加 8 点.
- [[aq_pressure_sturgeon]] / [[aq_abyss_eel]] —— 深海鱼, 只能在高压环境长期饲养.
- [[aq_aquaculture_handbook]] —— 14 页图文手册, 设备面板里也能直接打开.

## 相关页面

- [珍珠、鱼子酱与腌制](aqua-caviar.html) —— 海贝开壳、鱼子酱精制与肉类腌制.
- [Go Fishing! 水产养殖扩展](../mods/native_aquaculture_expansion.html) —— 本 mod 的导航页.
- [生产与经营](../sections/production-extensions.html) —— 本 mod 所在的分区.
- [安装攻略](../site/install-guide.html) —— 把 mod 放进 `Mods` 目录并启用.
