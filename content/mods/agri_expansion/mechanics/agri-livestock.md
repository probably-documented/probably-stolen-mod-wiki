---
title: 牲畜饲养与产物
mod: agri_expansion
---

*适用版本：深空当铺／可能是牧场物语（agri_expansion）v2.0.12*

本 mod 往游戏本体（Probably Stolen）的动物笼里加进了三种可养殖牲畜：穗羽鸟、短角豚和卷绒兽。它们白天住在普通鼠笼或集成农场的养殖区里，夜里按饱食度长身体、下蛋、长毛、产奶；也可以被宰成按重量分好的肉块。这篇说明三种牲畜怎么养、产物怎么收，以及各项数值的来源。

## 触发条件

- 触发时机：笼里放着牲畜时，每跨过一个新夜晚结算一次（据 AgriLivestockCage.cs:106、AgriLivestockRuntime.cs:257-311）。结算包括日龄 +1、喂食、清洁、疾病、增重，以及产蛋、长毛、产奶与配种。
- 前置条件：先解锁网络升级 `agri_expansion.LIVESTOCK`（“小兽牧养”，花费 900，前置 `RETIRED_RANCHER`）；开通时赠一对穗羽鸟（一雄一雌，日龄 3）与一把采集剪（据 AgriLivestockAccess.cs:30-44、AgriLivestockAccess.cs:61-78）。
- 补购渠道：与退役牧场主（老牧场主）对话结束后，其货架补上三种牲畜各一雄一雌，日龄分别取成年值 6／8／7，另有采集剪与挤奶器（据 AgriLivestockTraderPatch.cs:3-20、AgriLivestockAccess.cs:90-108）。
- 住处：三种牲畜都住普通动物笼；接入集成农场后放进养殖区，一个养殖区对应一笼（据 README.txt:5、AgriFarmHandbookText.cs:15）。
- 概率与判定：夜间结算只对“饱食且健康”的牲畜生效，条件是未死亡、未患病、未饥饿，且饱食度不低于 250／1000（据 AgriLivestockRuntime.cs:109-116）。产毛、产蛋、配种还要求它“有效”：已成年、体型到第 3 档，且满足上面的饱食健康条件（据 AgriLivestockRuntime.cs:118-125）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 入笼 | 把牲畜拖进动物笼或集成农场的养殖区 | 笼里没有空位时，蛋会留在母鸟身上等待，不会硬挤出来（据 AgriFarmHandbookText.cs:15） |
| 2. 夜间结算 | 日龄 +1，依次处理饥饿、喂食、清洁、免疫、疾病、拥挤、生育力与增重 | 日龄达到寿命当夜死亡，转为可宰的遗体（据 AgriLivestockRuntime.cs:280-287） |
| 3. 长身体 | 按体重曲线增重并检查体型档位，档位变化时换贴图与占格 | 饱食度低于 400 时，增重按 0.5 + 饱食度 ÷ 800 打折；饥饿时反而掉体重（据 AgriLivestockRuntime.cs:360-389） |
| 4. 产物 | 穗羽鸟下蛋／长羽，卷绒兽长绒，短角豚蓄奶 | 三条产物线互不共用进度（据 AgriLivestockRuntime.cs:318-357） |
| 5. 繁殖 | 非鸟类的雌兽妊娠期满后产下一只幼崽；穗羽鸟走受精蛋孵化 | 幼崽性别随机，产后母兽冷却 3 夜（据 AgriLivestockRuntime.cs:414-448、AgriLivestockRuntime.cs:450-495） |
| 6. 屠宰 | 在自动屠宰机上宰杀，按体重折算肉块，另按种类给皮、脂、羽、绒 | 肉块大小分四档，各有独立贴图与售价（据 AgriLivestockRuntime.cs:497-540、README.txt:5） |

规则要点：

- 三种牲畜的成年日龄、寿命与基础价：穗羽鸟 6／30／150，短角豚 8／40／240，卷绒兽 7／35／210（据 AgriLivestockRules.cs:27-29）。活体售价按日龄折算：基础价 ×（25 + 75 × 日龄 ÷ 成年日龄）÷ 100，最高不超过基础价（据 AgriLivestockItems.cs:205）。
- 体型分 4 档（0–3）。升到第 i 档要同时满足日龄 ≥ 该档日龄、体重 ≥ 该档标准体重的 65%；不满足就停在低档（据 AgriLivestockRules.cs:43-54）。
- 穗羽鸟与卷绒兽靠“饱食的成年夜”积累产物：每个有效夜晚进度 +1，满 3 夜得 1 份穗羽或卷绒，进度归零重计（据 AgriLivestockRules.cs:158-171）。手动收取要用采集剪点牲畜；集成农场养殖Ⅲ级后可自动收取（据 AgriLivestockInteraction.cs:7-30、AgriFarm.cs:3932）。
- 蛋：成年雌鸟每个有效夜晚下 1 枚；同区有未绝育的有效雄性时记作受精蛋。受精蛋在笼里放 3 夜孵出一只幼鸟，性别随机；收进仓库或离开笼子就暂停孵化（据 AgriLivestockRuntime.cs:342-352、AgriLivestockRules.cs:173-180、README.txt:5）。
- 奶：只有雌性短角豚产奶，从半成年（日龄 5）起每夜 150 mL，成年（日龄 8）后 300 mL，日龄 35 起回落到 150 mL（据 AgriLivestockRules.cs:129-142、AgriFarmHandbookText.cs:15）。体重超过 1000 g 再 +100 mL，之后每高出整 500 g 再加 50 mL；身上最多蓄 1000 mL，超出部分当夜作废（据 AgriLivestockRules.cs:136-149）。
- 取奶：把干净的液体容器拖到雌兽身上直接接，或把挤奶器装进笼子的挤奶器栏，放入容器后按“收集兽奶”；每 1000 mL 打包 1 份奶，容器本身留给你（据 AgriMilkingMachine.cs:233、AgriMilkingMachine.cs:63-116）。
- 配种：雌兽日龄 ≥ 成年且 < 寿命、有效、未绝育，同区有有效且未绝育的同种雄性，冷却为 0 时按当前生育力（默认 40）掷点；妊娠短角豚 4 夜、卷绒兽 5 夜，产仔后冷却 3 夜（据 AgriLivestockRules.cs:110-117、AgriLivestockRules.cs:27-29、AgriLivestockRuntime.cs:414-448）。穗羽鸟不走妊娠，只下蛋。
- 屠宰产出：肉量 = 体重（患病时 ×0.75），向上取整到 50 g，再按 400／200／100／50 g 从大到小贪心分块（据 AgriLivestockRules.cs:69-94）。短角豚体重超过 1000 g 另给 1 张皮；卷绒兽按 max(成年 ? 1 : 0, 体重 ÷ 500) 给兽脂；鸟与卷绒兽身上未收的穗羽／卷绒也会一并掉出（据 AgriLivestockRules.cs:96-108、AgriLivestockRuntime.cs:521-538）。
- 集成农场的养殖档位由养殖区数量决定：1／4／8／12 区依次到Ⅰ／Ⅱ／Ⅲ／Ⅳ级，Ⅴ级要求 12 区全部扩到 384 格；生长加成依次 0%／0%／15%／30%／50%／100%，改造位 0／1／2／3／3／3 个（据 FarmAnimalUpgradeRules.cs:15-17、FarmAnimalUpgradeRules.cs:37-60、README.txt:8）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 牲畜种类 | 穗羽鸟、短角豚、卷绒兽，共 3 种 | 否 | 据 AgriLivestockRules.cs:25-30 |
| 成年日龄 | 穗羽鸟 6／短角豚 8／卷绒兽 7 | 否 | 据 AgriLivestockRules.cs:27-29 |
| 寿命 | 穗羽鸟 30／短角豚 40／卷绒兽 35 天 | 否 | 据 AgriLivestockRules.cs:27-29 |
| 老年起始日龄 | 寿命减 5（短角豚 35） | 否 | 据 LivestockDefinition.cs:35 |
| 基础售价 | 150／240／210 | 否 | 据 AgriLivestockRules.cs:27-29 |
| 活体售价折算 | 基础价 ×（25 + 75 × 日龄 ÷ 成年日龄）÷ 100 | 否 | 据 AgriLivestockItems.cs:205 |
| 体型档位 | 4 档（0–3） | 否 | 据 AgriLivestockRules.cs:43-54 |
| 升档体重门槛 | 该档标准体重的 65% | 否 | 据 AgriLivestockRules.cs:48 |
| 每日食量系数 | 100／160／140 | 否 | 据 AgriLivestockItems.cs:64、AgriLivestockRules.cs:27-29 |
| 默认生育力 | 40 | 否 | 据 AgriLivestockItems.cs:65、AgriLivestockItems.cs:139-142 |
| 产毛／羽周期 | 3 个饱食的成年夜 | 否 | 据 AgriLivestockRules.cs:158-171 |
| 每次采集产量 | 1 份穗羽或卷绒 | 否 | 据 AgriLivestockRuntime.cs:191-209 |
| 蛋孵化夜数 | 3 夜 | 否 | 据 AgriLivestockRules.cs:9、AgriLivestockRules.cs:173-180 |
| 每夜产蛋 | 成年雌鸟 1 枚 | 否 | 据 AgriLivestockRuntime.cs:342-352 |
| 产奶起始日龄 | 5（半成年） | 否 | 据 AgriLivestockRules.cs:129-134、AgriLivestockRules.cs:28 |
| 半成年／老年产奶量 | 150 mL／夜 | 否 | 据 AgriLivestockRules.cs:135 |
| 成年产奶量 | 300 mL／夜 | 否 | 据 AgriLivestockRules.cs:135 |
| 体重产奶加成 | 超 1000 g 加 100 mL，每多整 500 g 再加 50 mL | 否 | 据 AgriLivestockRules.cs:136-142 |
| 单只蓄奶上限 | 1000 mL | 否 | 据 AgriLivestockRules.cs:7、AgriLivestockRules.cs:144-149 |
| 打包单位 | 1000 mL 兽奶 → 1 份奶 | 否 | 据 AgriMilkingRules.cs:7 |
| 挤奶器暂存上限 | 1,000,000 mL | 否 | 据 AgriMilkingMachine.cs:259 |
| 配种条件 | 日龄 ≥ 成年且 < 寿命、有效、未绝育、同区有有效雄性、冷却为 0 | 否 | 据 AgriLivestockRules.cs:110-117 |
| 妊娠期 | 短角豚 4 夜／卷绒兽 5 夜 | 否 | 据 AgriLivestockRules.cs:27-29 |
| 产后冷却 | 3 夜 | 否 | 据 AgriLivestockRuntime.cs:440 |
| 幼崽性别 | 雄／雌各 50% | 否 | 据 AgriLivestockRuntime.cs:431、AgriLivestockRuntime.cs:471 |
| 患病时肉量 | 体重 × 0.75 | 否 | 据 AgriLivestockRules.cs:69-77 |
| 肉块规格 | 50／100／200／400 g（s／m／l／xl） | 否 | 据 AgriLivestockRules.cs:32-34 |
| 肉块售价 | 17／34／73／178 | 否 | 据 AgriLivestockRules.cs:36、AgriLivestockRules.cs:79-82 |
| 穗羽鸟肉热量 | 每 100 g 165 | 否 | 据 AgriLivestockCooking.cs:131-135 |
| 短角豚肉热量 | 每 100 g 240 | 否 | 据 AgriLivestockCooking.cs:131-135 |
| 卷绒兽肉热量 | 每 100 g 210 | 否 | 据 AgriLivestockCooking.cs:131-135 |
| 兽皮产出条件 | 短角豚体重 > 1000 g | 否 | 据 AgriLivestockRules.cs:96-103 |
| 兽脂产出量 | max(成年 ? 1 : 0, 体重 ÷ 500) | 否 | 据 AgriLivestockRules.cs:105-108 |
| 产物售价 | 蛋 70／穗羽 75／卷绒 90／皮 105／兽脂 70／奶 100 | 否 | 据 AgriLivestockRules.cs:13-23、AgriMilkingMachine.cs:165 |
| 产物热量 | 蛋 75／奶 600／兽脂 450 | 否 | 据 AgriLivestockCooking.cs:137-149 |
| 养殖等级门槛 | 1／4／8／12 个养殖区 | 否 | 据 FarmAnimalUpgradeRules.cs:37-60 |
| 养殖生长加成 | 0%／0%／15%／30%／50%／100% | 随养殖等级 | 据 FarmAnimalUpgradeRules.cs:15 |
| 养殖改造位 | 0／1／2／3／3／3 个 | 随养殖等级 | 据 FarmAnimalUpgradeRules.cs:17 |
| 单区格数上限 | 96／192／384 格 | 随养殖等级 | 据 FarmAnimalUpgradeRules.cs:19-30 |
| 自动采集 | 养殖Ⅲ级开放 | 是（本区开关） | 据 AgriFarm.cs:3932、AgriFarm.cs:4064-4080 |
| 自动收蛋保留数 | 全部收取／保留 1 枚／保留 2 枚 | 是 | 据 AgriFarm.cs:3937-3943、AgriFarm.cs:4083-4101 |

## 相关物品

- [[agri_grainbird]] —— 穗羽鸟，下蛋并长穗羽，雌雄都能被剪羽（据 AgriLivestockItems.cs:203）。
- [[agri_shorthog]] —— 短角豚，雌兽产奶，体重过千克的遗体另给皮（据 AgriLivestockItems.cs:203、AgriLivestockRules.cs:96-103）。
- [[agri_fleecebeast]] —— 卷绒兽，长卷绒，屠宰另出兽脂（据 AgriLivestockItems.cs:203、AgriLivestockRules.cs:105-108）。
- [[agri_grainbird_egg]] —— 穗羽鸟蛋，可料理或出售；带受精标记的蛋能孵出幼鸟（据 AgriLivestockItems.cs:236-247）。
- [[agri_grainbird_feather]] —— 穗羽，制服衬料，也可按束出售（据 AgriLivestockItems.cs:50）。
- [[agri_fleece]] —— 卷绒，裁缝衬层材料（据 AgriLivestockItems.cs:51）。
- [[agri_shorthog_hide]] —— 短角豚皮，工服加固材料（据 AgriLivestockItems.cs:52）。
- [[agri_animal_fat]] —— 兽脂，料理机煎肉用，也能出售（据 AgriLivestockItems.cs:53）。
- [[agri_livestock_milk]] —— 封装奶，每份 1000 mL，可直接用于奶食与奶饮配方（据 AgriMilkingMachine.cs:158）。
- [[agri_harvest_shears]] —— 采集剪，手动收穗羽与卷绒的工具（据 AgriLivestockItems.cs:307-318）。
- [[agri_livestock_milker]] —— 挤奶器，装进笼子的挤奶器栏后接奶并打包（据 AgriMilkingMachine.cs:228-233）。
- 各规格肉块：[[agri_grainbird_meat_s]]、[[agri_grainbird_meat_m]]、[[agri_grainbird_meat_l]]、[[agri_grainbird_meat_xl]]、[[agri_shorthog_meat_s]]、[[agri_shorthog_meat_m]]、[[agri_shorthog_meat_l]]、[[agri_shorthog_meat_xl]]、[[agri_fleecebeast_meat_s]]、[[agri_fleecebeast_meat_m]]、[[agri_fleecebeast_meat_l]]、[[agri_fleecebeast_meat_xl]] —— 按 50／100／200／400 g 分档，可作本种菜谱的主料，也能替代普通肉料（据 AgriLivestockItems.cs:271-298）。

## 相关页面

- [料理与餐包](agri-cooking.html) —— 12 道牧场料理与 2 款奶饮用到三种兽肉、鸟蛋、兽脂与封装奶（据 README.txt:4）。
- [种植与作物](agri-crops.html) —— 料理里的黄金穗、赤瓤果等作物来自种植线。
- [深空当铺／可能是牧场物语](../mods/agri_expansion.html) —— mod 导航页，其余机制线从这里进入。
- [物品检索器](../search.html) —— 按名字查肉块、奶与采集工具。
