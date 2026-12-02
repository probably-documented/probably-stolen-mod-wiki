---
title: 种植与作物
mod: agri_expansion
---

*适用版本：深空当铺／可能是牧场物语（agri_expansion）v2.0.12*

本 mod 的种植线在游戏本体的水培系统上增加了 19 种作物（据 README），每种作物有独立的生长参数、尺寸分档、初始基因与种子增殖几率；收成既能下锅，也能进植物化学、纤维与香水等后续工序。这篇说明种子从哪来、一茬作物怎样从播种走到收获，以及哪些数值会影响收成。

## 触发条件

- 触发时机：把种子放进水培装置的种子位后开始生长；在集成农场里则是放进某块种植区的“本区种子”位（据 AgriFarmHandbookText.cs:10）。
- 前置条件：普通作物需要可工作的水培设备；超科技作物只能种在超科技水培系统，或终端达到Ⅴ级的集成农场（据 AgriSuperCrops.cs:165-177）。
- 种子来源一：解锁 `RETIRED_FARMER` 后，基础 5 种与 11 种新作物的种子进入商人直售表（据 AgriItems.cs:117-132、AgriNextItems.cs:114-124）。
- 种子来源二：超科技种子与超科技水培系统由超科技走私商在对话结束时上架（据 AgriSuperHydro.cs:88-113）。
- 种子来源三：战利品表 `agri_seeds` 收录 12 种种子（基础 5 种加 7 种新作物），每条权重相同（据 LootTables/agri_seeds.json:2-55）。
- 概率与判定：种子增殖不是每次收获都必触发，而是按每颗种子在播种时抽好的 0–9999 票号与几率比较（据 AgriSeedPropagationStartPatch.cs:10-15、AgriSeedPropagationRules.cs:37-43）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 播种 | 种子进入水培种子位，开始累计生长进度 | 集成农场的新种植区默认把培养液补到一成（据 AgriFarmHandbookText.cs:10） |
| 2. 生长 | 按作物的耗水、养分、矿物质参数消耗培养液，进度到顶后成熟 | 缺水、缺电或缺饲料时相关区域停机保护（据 AgriFarmMachine.cs:58） |
| 3. 收获 | 按单轮产量与健康度把收成分到小、普通、大、巨大四档 | 分档由本体 `PlantHarvest.SplitByHealth` 完成，本 mod 只传入产量与健康度（据 AgriPlants.cs:67、AgriNextCatalog.cs:361） |
| 4. 返种 | 非多年生作物每次收获返 1 颗种子；多年生作物只在首次成熟时判定一次 | 增殖命中时，原本返 1 颗的变成返 2 颗（据 AgriSeedPropagation.cs:57-74、AgriSeedPropagationRules.cs:46-53） |
| 5. 分流入库 | 集成农场里收成进物资仓，种子回种子库，默认记住这一茬并继续找同种种子 | 终端Ⅱ级起可排队轮作、回收多余种子（据 AgriFarmHandbookText.cs:10-11） |

规则要点：

- 四档尺寸的价格系数是小 0.5、普通 1、大 1.5、巨大 2，收获物价格按基础价向下取整（据 AgriCropRules.cs:18、AgriCropRules.cs:45）。新作物的尺寸价格同样按此系数计算（据 AgriNextCatalog.cs:307-308）。
- 占格随尺寸变化：小 1×1，普通 1×2，大 2×2，巨大通常 2×3；倭瓜与铁果的巨大规格宽 3 格（据 AgriCropRules.cs:38-44、AgriNextCatalog.cs:309-315）。
- 不是每种作物都有全部四档：磁流花只有小、普通、大，酒葫芦只有普通、大（据 AgriNextCatalog.cs:113、AgriNextCatalog.cs:219）。
- 酒葫芦是多年生，收获后还能继续结果；其 `Refruit` 参数为 20（据 AgriNextCatalog.cs:218、AgriNextCatalog.cs:339-342）。想换掉多年生植株，要在种植区“更多设置”里砍伐（据 AgriFarmHandbookText.cs:10）。
- 基础 5 种作物由 `AgriCropRules` 按五种基础作物乘四个尺寸档生成，种子增殖几率另列（据 AgriCropRules.cs:8-18）。
- 铁果按尺寸冶炼：小铁果×3 得金属锭×1，铁果×3 得×2，大铁果×2 得×3，巨大铁果×1 得×2（据 AgriCropRules.cs:79-97）。
- 集成农场中，一台水培系统开一块种植区；终端Ⅰ到Ⅴ级分别可同时启用 4、8、12、18、24 块（据 AgriFarmRules.cs:25、AgriFarmHandbookText.cs:9）。接入的水培系统凑够 1、4、8、12、16 台时，种植档位依次提高，性能与质量各加 0%、20%、50%、100%、200%（据 AgriFarmRules.cs:29、AgriFarmRules.cs:41）。
- 终端Ⅲ级可代管培养液矿物质，Ⅳ级播种时有三成机会优选性状，并可选优选方向（据 AgriFarmRules.cs:113-120、AgriFarmHandbookText.cs:11）。
- 水培营养片：终端Ⅱ级起，6 颗多余种子换 1 片；10 件动物粪便也可换 1 片（据 AgriFarmRules.cs:17、AgriFarmHandbookText.cs:18）。单区矿物质比例最高一成（据 AgriFarm.cs:2646）。
- 种子是否有增殖能力受返种基因影响；界面会直接标“不育，无法通过收获增殖种子”（据 AgriSeedPropagation.cs:86-89）。
- 超科技作物不能改造基因，收成只有标准大小；环境不符时停止生长，且不扣培养物与电量（据 AgriSuperCrops.cs:196、AgriSuperManual.cs:5）。

## 数值一览

### 通用数值

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 作物总数 | 19 种 | 否 | 据 README；据 AgriCropHandbook.cs:15-19 |
| 尺寸档位 | 小、普通、大、巨大 | 否 | 据 AgriCropRules.cs:14-16 |
| 尺寸价格系数 | 0.5 / 1 / 1.5 / 2 | 否 | 据 AgriCropRules.cs:18 |
| 种子增殖票号范围 | 0–9999 | 否 | 据 AgriSeedPropagation.cs:27 |
| 种子增殖命中条件 | 票号 < 几率×100 | 否 | 据 AgriSeedPropagationRules.cs:37-43 |
| 非多年生作物返种 | 每次收获返 1 颗 | 受返种基因影响 | 据 AgriSeedPropagation.cs:63-66 |
| 增殖命中后的返种 | 由 1 颗变为 2 颗 | 受返种基因影响 | 据 AgriSeedPropagationRules.cs:46-53 |
| 多年生作物增殖判定 | 仅首次成熟判定一次 | 否 | 据 AgriSeedPropagation.cs:67-74 |
| 集成农场每台水培 | 1 块种植区 | 否 | 据 AgriFarmHandbookText.cs:9 |
| 终端可启用种植区 | 4 / 8 / 12 / 18 / 24 块 | 随终端等级 | 据 AgriFarmRules.cs:25 |
| 水培档位门槛 | 1 / 4 / 8 / 12 / 16 台 | 否 | 据 AgriFarmRules.cs:29 |
| 种植档位性能与质量加成 | 0% / 20% / 50% / 100% / 200% | 随水培档位 | 据 AgriFarmRules.cs:41 |
| 新种植区默认补水比例 | 10% | 是 | 据 AgriFarmHandbookText.cs:10 |
| 单区矿物质比例上限 | 10% | 是 | 据 AgriFarm.cs:2646 |
| 终端Ⅳ播种优选几率 | 30% | 随终端等级 | 据 AgriFarmRules.cs:113-120 |
| 多余种子换营养片 | 6 颗换 1 片 | 否 | 据 AgriFarmRules.cs:17 |
| 动物粪便换营养片 | 10 件换 1 片 | 否 | 据 AgriFarmHandbookText.cs:18 |

### 16 种普通作物

表中的“生长进度”与“单轮产量”是 `PlantDefinition` 构造时的 `Progress`、`Count` 两个参数；“养分／范围／矿物”依次对应 `Nutriment` 的三个参数，`Range` 的具体作用待补充。

| 种子 | 生长进度 | 单轮产量 | 耗水 | 养分／范围／矿物 | 增殖几率 | 种子价 | 收获基础价 | 来源 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| [[plasma_grass_seed]] 电浆草 | 24 | 5 | 90 | 150 / 75 / 40 | 12% | 45 | 30 | 据 AgriPlants.cs:26；据 AgriItems.cs:104；据 AgriCropRules.cs:12；据 AgriSeedPropagationRules.cs:10 |
| [[air_algae_seed]] 空气藻 | 26 | 5 | 80 | 120 / 75 / 35 | 18% | 40 | 28 | 据 AgriPlants.cs:31；据 AgriItems.cs:105；据 AgriCropRules.cs:12；据 AgriSeedPropagationRules.cs:11 |
| [[hemostatic_vine_seed]] 止血藤 | 22 | 2 | 70 | 140 / 75 / 40 | 11% | 38 | 20 | 据 AgriPlants.cs:36；据 AgriItems.cs:106；据 AgriCropRules.cs:12；据 AgriSeedPropagationRules.cs:12 |
| [[wagua_seed]] 倭瓜 | 30 | 3 | 120 | 200 / 75 / 50 | 14% | 42 | 45 | 据 AgriPlants.cs:40；据 AgriItems.cs:107；据 AgriCropRules.cs:12；据 AgriSeedPropagationRules.cs:13 |
| [[iron_fruit_seed]] 铁果 | 28 | 3 | 60 | 180 / 75 / 45 | 8% | 50 | 55 | 据 AgriPlants.cs:45；据 AgriItems.cs:108；据 AgriCropRules.cs:12；据 AgriSeedPropagationRules.cs:14 |
| [[broadleaf_seed]] 阔叶菜 | 20 | 5 | 65 | 120 / 100 / 28 | 19% | 30 | 18 | 据 AgriNextCatalog.cs:13-31；据 AgriSeedPropagationRules.cs:22 |
| [[redpulp_seed]] 赤瓤果 | 28 | 4 | 90 | 180 / 75 / 38 | 15% | 55 | 32 | 据 AgriNextCatalog.cs:35-53；据 AgriSeedPropagationRules.cs:23 |
| [[podbean_seed]] 厚荚豆 | 32 | 6 | 55 | 160 / 100 / 42 | 17% | 60 | 36 | 据 AgriNextCatalog.cs:57-75；据 AgriSeedPropagationRules.cs:24 |
| [[crisp_gourd_seed]] 脆节瓜 | 24 | 5 | 100 | 150 / 85 / 30 | 16% | 40 | 24 | 据 AgriNextCatalog.cs:79-97；据 AgriSeedPropagationRules.cs:25 |
| [[magnet_flower_seed]] 磁流花 | 28 | 4 | 75 | 160 / 75 / 45 | 9% | 48 | 32 | 据 AgriNextCatalog.cs:101-117；据 AgriSeedPropagationRules.cs:15 |
| [[acid_pod_seed]] 酸囊果 | 32 | 4 | 100 | 250 / 50 / 60 | 10% | 44 | 26 | 据 AgriNextCatalog.cs:121-137；据 AgriSeedPropagationRules.cs:16 |
| [[alkali_plant_seed]] 碱蓬 | 24 | 3 | 70 | 140 / 100 / 40 | 13% | 42 | 26 | 据 AgriNextCatalog.cs:141-157；据 AgriSeedPropagationRules.cs:17 |
| [[golden_ear_seed]] 黄金穗 | 36 | 4 | 125 | 280 / 40 / 65 | 6% | 110 | 85 | 据 AgriNextCatalog.cs:161-180；据 AgriSeedPropagationRules.cs:18 |
| [[dryland_thorn_seed]] 旱地荆藤 | 24 | 5 | 40 | 100 / 125 / 30 | 20% | 28 | 14 | 据 AgriNextCatalog.cs:184-202；据 AgriSeedPropagationRules.cs:19 |
| [[wine_gourd_seed]] 酒葫芦（多年生） | 36 | 3 | 95 | 200 / 60 / 45 | 5% | 65 | 45 | 据 AgriNextCatalog.cs:206-223；据 AgriSeedPropagationRules.cs:20 |
| [[plastic_pod_seed]] 塑脂荚 | 32 | 8 | 85 | 260 / 75 / 70 | 7% | 35 | 3 | 据 AgriNextCatalog.cs:227-243；据 AgriSeedPropagationRules.cs:21 |

补充：

- 黄金穗的产物属于奢侈食物，卡路里为 500（据 AgriNextCatalog.cs:173-175）。
- 酸囊果与碱蓬的产物带化学用品品类；磁流花产物是家居用品，酒葫芦与塑脂荚等无食用标记的新作物产物为材料（据 AgriNextItems.cs:50-70）。
- 收获物热量按基础卡路里乘尺寸系数计算；倭瓜的基础热量是 4000（据 AgriItems.cs:223、AgriNextItems.cs:52）。
- 碱蓬与旱地荆藤在植物定义里分别带 0.35 与 0.2 的 `Contaminant` 参数，具体影响待补充（据 AgriNextCatalog.cs:331-338）。

### 3 种超科技作物

| 种子 | 周期 | 培养要求 | 产量 | 产物售价 | 来源 |
| --- | --- | --- | --- | --- | --- |
| [[star_marrow_orchid_seed]] 星髓兰 | 14 天 | 每轮 500 mL 百分之百纯水，不得含矿物质或杂质 | 健康满时最多 6 株 | 650 | 据 AgriSuperManual.cs:5；据 AgriSuperRules.cs:35-77；据 AgriSuperCrops.cs:111 |
| [[mimic_flower_seed]] 拟似花 | 16 天 | 每轮 200 mL 无水培养物 | 4–8 朵 | 250 | 据 AgriSuperManual.cs:5；据 AgriSuperRules.cs:35-77；据 AgriSuperCrops.cs:111 |
| [[fate_wheel_fruit_seed]] 命轮树 | 30 天 | 每轮 100 mL 非液体干物质，不得含任何液体 | 1 颗果实 | 2000 | 据 AgriSuperManual.cs:5；据 AgriSuperRules.cs:35-77；据 AgriSuperCrops.cs:111 |

补充：

- 三种超科技种子售价均为 1000（据 AgriSuperCrops.cs:88）。
- 星髓兰与拟似花的产量随健康度变化：星髓兰为 `max(1, 6×健康/100)`，拟似花为 `4 + 4×健康/100`，命轮树固定 1 颗（据 AgriSuperRules.cs:61-77）。
- 成熟时除产物外返还 1 颗同种种子（据 AgriSuperCrops.cs:179-190）。
- 命轮果使用后永久增加 10 点幸运，可叠加（据 AgriSuperManual.cs:13）。

## 初始基因

普通作物的初始基因写在植物定义或作物表里；等级用罗马数字表示。

| 种子 | 初始基因 | 来源 |
| --- | --- | --- |
| [[plasma_grass_seed]] | 电浆富集Ⅰ、快速生长Ⅰ、强健Ⅰ | 据 AgriPlants.cs:26-30 |
| [[air_algae_seed]] | 深度净化Ⅰ、净化Ⅱ、强健Ⅰ | 据 AgriPlants.cs:31-35 |
| [[hemostatic_vine_seed]] | 强效止血Ⅰ、快速生长Ⅰ | 据 AgriPlants.cs:36-39 |
| [[wagua_seed]] | 高能Ⅰ、美味Ⅰ、丰产Ⅰ | 据 AgriPlants.cs:40-44 |
| [[iron_fruit_seed]] | 致密铁Ⅰ、耐旱Ⅰ、强健Ⅰ | 据 AgriPlants.cs:45-49 |
| [[broadleaf_seed]] | 可食用Ⅰ、快速生长Ⅰ、强健Ⅰ、营养贫乏Ⅰ | 据 AgriNextCatalog.cs:30-31 |
| [[redpulp_seed]] | 可食用Ⅰ、美味Ⅰ、丰产Ⅰ、脆弱Ⅰ | 据 AgriNextCatalog.cs:52-53 |
| [[podbean_seed]] | 可食用Ⅰ、营养丰富Ⅱ、耐旱Ⅰ、生长缓慢Ⅰ | 据 AgriNextCatalog.cs:74-75 |
| [[crisp_gourd_seed]] | 可食用Ⅰ、快速生长Ⅰ、丰产Ⅰ、耗水量大Ⅰ | 据 AgriNextCatalog.cs:96-97 |
| [[magnet_flower_seed]] | 磁体Ⅰ、强健Ⅰ | 据 AgriNextCatalog.cs:116-117 |
| [[acid_pod_seed]] | 酸性植物Ⅰ、丰产Ⅰ、脆弱Ⅰ | 据 AgriNextCatalog.cs:136-137 |
| [[alkali_plant_seed]] | 碱性植物Ⅰ、耐旱Ⅱ、强健Ⅰ、生长缓慢Ⅰ | 据 AgriNextCatalog.cs:156-157 |
| [[golden_ear_seed]] | 可食用Ⅰ、美味Ⅲ、营养丰富Ⅰ、脆弱Ⅱ、生长缓慢Ⅱ、耗水量大Ⅱ | 据 AgriNextCatalog.cs:179-180 |
| [[dryland_thorn_seed]] | 可食用Ⅰ、耐旱Ⅲ、强健Ⅱ、难以下咽Ⅱ、营养贫乏Ⅰ | 据 AgriNextCatalog.cs:201-202 |
| [[wine_gourd_seed]] | 酒酿Ⅰ、多年生Ⅰ、脆弱Ⅰ | 据 AgriNextCatalog.cs:222-223 |
| [[plastic_pod_seed]] | 聚塑Ⅰ、生长缓慢Ⅰ | 据 AgriNextCatalog.cs:242-243 |

本 mod 新增的五种基因及其上限：

| 基因 | 等级上限 | 效果 | 来源 |
| --- | --- | --- | --- |
| 磁体 | 10 | 普通规格每级吸收 1 + 0.5×(等级−1) mL 重金属，随尺寸变化 | 据 AgriNextTraits.cs:19；据 AgriTraitDescriptions.cs:12-16 |
| 酸性植物 | 5 | 普通规格每级提供 10 mL 酸液，随尺寸变化；与碱性植物互斥 | 据 AgriNextTraits.cs:20；据 AgriTraitDescriptions.cs:17-20 |
| 碱性植物 | 5 | 普通规格每级提供 10 mL 碱液，随尺寸变化；与酸性植物互斥 | 据 AgriNextTraits.cs:21；据 AgriTraitDescriptions.cs:17-20 |
| 酒酿 | 5 | 售价每级 +20%，普通规格每级酒精 10 mL | 据 AgriNextTraits.cs:22；据 AgriTraitDescriptions.cs:21-22 |
| 聚塑 | 5 | 普通规格每级提供 100 点塑脂，每 300 点制 1 份打印耗材 | 据 AgriNextTraits.cs:23；据 AgriTraitDescriptions.cs:23-24 |

## 相关物品

- [[agri_crop_handbook]] —— 农作物手册，记录 19 种作物的用途与加工方法；种植条件与基因说明指向水培手册（据 AgriCropHandbook.cs:146-165）。
- [[agri_integrated_farm]] —— 废弃农场主机，把水培、种子库、物资仓与自动供水接成一套。
- [[agri_super_hydroponic]] —— 超科技水培系统，可种普通作物与三种超科技作物，内置三维各 +100%（据 AgriSuperManual.cs:5）。

## 相关页面

- [深空当铺／可能是牧场物语](../mods/agri_expansion.html) —— mod 导航页，其余机制线（料理、香水、养殖、裁缝、集成农场）从这里进入。
