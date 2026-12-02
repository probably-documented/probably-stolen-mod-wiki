---
title: 纤维与裁缝
mod: agri_expansion
---

*适用版本：深空当铺／可能是牧场物语（agri_expansion）v2.0.12*

纤维与裁缝是同一条生产链的两段：纤维加工机把作物与药材纺成布料、绷带和敷料，缝纫机再把布料连同工具、牲畜材料做成九套职业制服；做好的制服放进衣柜选定，次日起全天生效。README 把这一段概括为「九种职业制服、三档制衣流程、裁剪/缝合/校准小游戏、分批备料与返工」（据 README:9），2.0.12 又把羊毛、羽毛、兽皮按职业用途加进了装配材料（据 README:4）。

## 触发条件

- 纤维加工机：不需要任何解锁，博士柜台无条件上架，售价 300（据 AgriFiberMachine.cs:212-218；据 AgriFiberMachine.cs:302）。
- 缝纫机与衣柜：升级树里的「缝纫工艺」，费用 800，前置节点 `RETIRED_FARMER`；开通时发放缝纫机、衣柜、《老裁缝的制衣笔记》各一件，之后博士柜台只为没买过的人补售这三件（据 AgriTailoringAccess.cs:32；据 AgriTailoringAccess.cs:36；据 AgriTailoringAccess.cs:50-73；据 AgriTailoringAccess.cs:83-89）。
- 纤维机开工条件：机器已放置、机身开关打开、电池槽里有电池、成品区放得下（据 AgriFiberProduction.cs:23-34）。
- 纤维机的加工在一轮结束时执行：过夜算一轮，每次涡轮加速也单独算一轮，不占用当晚的正常生产（据 AgriFiberMachine.cs:342-345；据 AgriFiberMachine.cs:204）。
- 缝纫机每个工序都要手动点「开始本工序」；工序要么是小游戏、要么是过夜等待，材料与电力在点下去的瞬间结算（据 TailorView.cs:123；据 TailorView.cs:228-265）。
- 概率与判定：布料品质在每件成品产出时掷骰，点数由模组质量加成与本次投入原料的尺寸加成合成（据 AgriFiberProduction.cs:45；据 AgriFiberRules.cs:88-101）。

## 运作流程

### 纤维加工机

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 投料 | 原料区只收能被归类的物件：韧棉纤维、空气藻、电浆草叶、止血藤、医疗用品（普通），以及带塑脂点数的收获物 | 归类在投入时判定，归不了类的拖不进去（据 AgriFiberItems.cs:45-84；据 AgriFiberMachine.cs:335） |
| 2. 选模式 | 「加工模式」六个单选：基础布料、高级布料、奢侈布料、高级绷带、复合敷料、塑脂成型 | 默认第一个；选择写进机器存档（据 AgriFiberMachine.cs:62-66；据 AgriFiberMachine.cs:316-328） |
| 3. 备电与开关 | 电池槽放电池、机身开关打开，之后过夜或点涡轮加速 | 缺电或关机时该轮直接不执行（据 AgriFiberProduction.cs:23-34） |
| 4. 结算一轮 | 按性能算本轮处理次数，逐件扣掉配方用量、掷布料品质、把成品放进成品区 | 每轮只扣一次电；多件同轮也只扣一次（据 AgriFiberProduction.cs:46；据 AgriFiberProduction.cs:122-132） |
| 5. 收成品 | 布料按品质改名与定价；医用类按次数显示剩余可用 | 成品不再叠放，占格见数值一览（据 AgriFiberItems.cs:157-197） |

规则要点：

- 每轮处理次数 = 1 + 向下取整（性能加成 ÷ 50），性能 +50% 就多处理一件（据 AgriFiberRules.cs:83-86）。
- 只消耗配方需要的数量，其余原料原样留在原料区；原料不足、缺电、关机或成品放不下时，这一次加工不执行（据 AgriFiberRules.cs:144-177；据 AgriFiberMachine.cs:204）。
- 布料品质点数 = 模组质量加成 + 本次投入原料的尺寸加成之和，夹在 0 到 200 之间；点数每满 100 固定升一级，余数按百分比掷出再升一级（据 AgriFiberRules.cs:88-101）。
- 尺寸加成只算本次被消耗的原料：小型 −20、标准 0、大型 +20、巨大 +50（据 AgriFiberRules.cs:56-63；据 AgriFiberItems.cs:91）。
- 掷骰按「存档 ID＋机器＋天数＋轮次＋件序＋产品」取固定值，同一轮里重进界面不会重掷（据 AgriFiberProduction.cs:191-217）。
- 「塑脂成型」是第六种模式：带聚塑基因的收获物累计 300 点塑脂换 1 份原版 3D 打印耗材，余量记在机器里，质量每 1% 提高 1% 塑脂利用率（据 AgriFiberRules.cs:132-143；据 AgriPlasticProduction.cs:17-28）。
- 布料的品级固定三档：普通、优秀、完美（据 AgriFiberRules.cs:49-54）。
- 两种医疗用品没有品质：高级绷带按普通绷带方式使用一次即消耗；复合敷料可用 5 次，每次用后拾荒不受伤、保护持续到下次睡醒，可以提前使用，但不免疫其他伤害（据 AgriFiberItems.cs:199-251；据 AgriFiberItems.cs:264-273；据 AgriFiberMachine.cs:204）。
- 开通「工业化处理」（500，前置同为 `RETIRED_FARMER`）并绑定供料农场后，可以打开「从农场补料」：先用机内原料，缺的按许可与保留量从农场仓库扣，默认关闭（据 AgriIndustry.cs:161；据 AgriIndustry.cs:165；据 AgriFiberMachine.cs:204）。

### 缝纫机

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 选制服 | 界面先列出九套制服，选定后写入机器存档 | 选定前不消耗任何材料（据 TailorView.cs:93-111） |
| 2. 分批投料 | 把材料丢进原料区，点「分批投入材料」转进暂存区，界面实时显示每项「已交/需要」 | 没用到的留在暂存区，可随时「返还已投入材料」（据 TailorView.cs:115-131；据 TailorMaterialPlan.cs:156-198） |
| 3. 开工 | 材料与电力够时点「开始本工序」；小游戏工序进入小游戏，过夜工序转「等待过夜」 | 电力在开工瞬间扣，裁剪与校准不耗电（据 TailorView.cs:222-261；据 AgriTailoringRules.cs:71-78） |
| 4. 小游戏 | 裁剪：左右键转向、按住空格沿线裁，先上衣后裤子；缝合：针位进入亮区时点击；校准：调肩、袖口、腰带，最多检查 5 次 | 校准可以满意就提前确认完成（据 AgriTailoringGameWindow.cs:276；据 AgriTailoringGameWindow.cs:559；据 AgriTailoringGameWindow.cs:583） |
| 5. 过夜 | 预处理、装配、固化三个工序各需跨越一夜 | 次日打开机器时工序自动推进（据 TailorView.cs:310-319；据 AgriTailoringRules.cs:53-60） |
| 6. 返工 | 对不满意的裁剪、缝合、校准可以重做，只补一份对应耗材，不另等一夜也不多收电 | 重做后按新手艺计分（据 TailorView.cs:321-348；据 AgriTailoringManualText.cs:43） |
| 7. 领取 | 全部工序完成后点「结束/放弃本件」，成品落到成品区，剩余材料一并退回 | 成品区放不下时先腾位置；放弃不返还已消耗材料，需二次确认（据 TailorView.cs:350-405） |

规则要点：

- 九套制服按顺序分三档，档位决定布料、工序数与耗电：第 1 至 3 套用基础布料、3 道工序，第 4 至 6 套用高级布料、5 道工序，第 7 至 9 套用奢侈布料、7 道工序（据 UniformRecipe.cs:13；据 UniformRecipe.cs:19；据 UniformRecipe.cs:21-56）。
- 每件制服固定消耗 6 份对应布料：基础档在裁剪工序交，高级与奢侈档在预处理工序交（据 AgriTailoringRules.cs:90-107）。
- 高级档要 2 L 优质及以上水、250 mL 酒精；奢侈档要 2 L 纯水、500 mL 酒精；水与酒按下毫升数取用，瓶子留在玩家手里（据 AgriTailoringRules.cs:96-97；据 TailorNeed.cs:44-50；据 AgriTailoringManualText.cs:9）。
- 缝合工序：全档都要 2 份 3D 打印耗材；高级档另加 6 份空气藻，奢侈档另加 250 mL 稳定剂（据 AgriTailoringRules.cs:108-119）。
- 奢侈档多出衬层与固化：衬层要 3 份高级布料＋2 份打印耗材，固化要高纯度金属锭 2 块＋2 份打印耗材（据 AgriTailoringRules.cs:99-103；据 AgriTailoringRules.cs:120-124；据 TailorNeed.cs:92-99）。
- 种子、模组、奢侈品、枪械这类材料按「不同种类」计：作物种子要 12 种、植物专属模组 6 种、奢侈品 10 种（据 AgriTailoringRules.cs:162-164；据 AgriTailoringRules.cs:194；据 TailorNeed.cs:52-75）。
- 安保制服要一支价值超过 500 的枪（含配件），交出去会连配件一起消耗，开工前有专门的核对弹窗；枪匠制服的 II／III 级武器许可证只借来核对，完工后退还（据 AgriTailoringRules.cs:184；据 TailorNeed.cs:76-91；据 TailorView.cs:188-214；据 TailorMaterialPlan.cs:150-153）。
- 成衣品质不看单件布料，而看「布料均分 × 0.4 ＋ 小游戏均分 × 0.6」：布料每件按 60／80／100 记分再取平均，小游戏取已完成的裁剪、缝合、校准三场的平均分（据 AgriTailoringRules.cs:21-32；据 TailorMaterialPlan.cs:117-121；据 TailorJob.cs:37-70）。
- 成品价 = 向下取整（（投进去的材料价值 ＋ 300／500／1000 工钱）× 品质乘数），优秀 ×1.2、完美 ×1.5；退回的瓶子、许可证和返工碎料不计入（据 AgriTailoringRules.cs:47-51；据 TailorMaterialPlan.cs:98-149；据 AgriTailoringManualText.cs:52）。
- 制服不叠放，占 2×4 格；奢侈档同时算奢侈品（据 AgriUniformItems.cs:58-66）。

## 九套制服

工序与共用材料（每套只走自己档位的工序，空栏表示该档没有这道工序）：

| 工序 | 基础档 | 高级档 | 奢侈档 |
| --- | --- | --- | --- |
| 预处理 | — | 高级布料 6、优质及以上水 2 L、酒精 250 mL | 奢侈布料 6、纯水 2 L、酒精 500 mL |
| 复合衬层 | — | — | 高级布料 3、3D 打印耗材 2 |
| 裁剪 | 基础布料 6 | — | — |
| 缝合 | 3D 打印耗材 2 | 打印耗材 2、空气藻 6 | 打印耗材 2、稳定剂 250 mL |
| 装配 | 各职业追加材料（见下表） | 同左 | 同左 |
| 固化定型 | — | — | 高纯度金属锭 2、打印耗材 2 |
| 校准 | — | 小游戏 | 小游戏 |

各职业的装配追加材料（据 AgriTailoringRules.cs:129-240；牲畜材料部分据 README:4）：

| 制服 | 档位 | 装配追加材料 | 牲畜材料 |
| --- | --- | --- | --- |
| [[agri_uniform_scavenger]] 拾荒者 | 基础 | 工具箱 1、金属锭 2、止血藤 4、线缆 2 | 短角豚皮 2 |
| [[agri_uniform_mechanic]] 维修工 | 基础 | 螺丝刀 1、等离子切割机 1、电子元件（普通）2、金属螺丝 4、电浆草叶 6 | 卷绒 2、短角豚皮 2 |
| [[agri_uniform_breeder]] 畜牧者 | 基础 | 医疗用品（普通）2、空气藻 4、线缆 2、老鼠皮 6 | 卷绒 2、穗羽 2 |
| [[agri_uniform_gardener]] 园艺师 | 高级 | 不同作物种子 12、水培营养片 12、不同植物专属模组 6、植物分析仪 1 | 卷绒 2、穗羽 2 |
| [[agri_uniform_chef]] 厨师 | 高级 | 切肉刀 1、厨刀 1、鳗鱼肉片 4、金属锭 4、大肉块 4 | 短角豚皮 2 |
| [[agri_uniform_security]] 安保人员 | 高级 | 警报系统 1、便携式 X 射线扫描仪 1、眩晕警棍 2、价值超过 500 的枪 1、金属锭 4 | 卷绒 2、短角豚皮 4 |
| [[agri_uniform_buyer]] 采购经理 | 奢侈 | 标签打印机 1、蓝色标签打印机 1、放大镜 1、不同奢侈品 10 | 卷绒 4、穗羽 2 |
| [[agri_uniform_chemist]] 化学家 | 奢侈 | 化学用品（普通）2、化学用品（管制）2、医疗用品（普通）2、奥克莫吸注射器 6 | 卷绒 2、短角豚皮 2 |
| [[agri_uniform_gunsmith]] 枪匠 | 奢侈 | 枪械零件 6、金属锭 6、等离子切割机 1、II／III 级武器许可证 1（完工返还） | 卷绒 2、短角豚皮 4 |

穿着效果（品质把效果整体放大：优秀 ×1.5、完美 ×2；下表是普通档数值，据 AgriTailoringRules.cs:34-45；据 AgriUniformItems.cs:109-141）：

| 制服 | 普通档效果 | 完美档效果 |
| --- | --- | --- |
| 拾荒者 | 额外拾荒 2 次；受伤概率 −50%；拾荒数量 +50% | 额外 4 次；−100%；+100% |
| 维修工 | 机器耗电 −25%；模组退化/损坏概率 −50%；学习型模组成长 +100% | −50%；−100%；+200% |
| 畜牧者 | 鱼鼠产肉与生长 +25%；鼠基因优选概率 ×1.5 | +50%；×2 |
| 园艺师 | 作物产量 +25%；生长需求 −25%；污染损失 −25% | +50%；−50%；−50% |
| 厨师 | 料理与饮品品质、双份概率、售价各 +15% | 各 +30% |
| 安保人员 | 免于偷窃；犯罪档案增长 −25%、消退 +25%；贿赂价 200 | −50%、+50%；贿赂价 100 |
| 采购经理 | 出售收入 +15%；采购支出 −15% | +30%；−30% |
| 化学家 | 化学成品品质 +25%；化学交易犯罪 −25% | +50%；−50% |
| 枪匠 | 武器升一级概率 25%；武器售价 +15%；武器顾客预算 +25% | 50%；+30%；+50% |

衣柜与生效规则：

- 衣柜售价 300，占 3×4 格，合计可存 30 件制服（按件数累计，制服本身不叠放）（据 AgriWardrobe.cs:80；据 AgriWardrobe.cs:83；据 AgriWardrobe.cs:84）。
- 只有放在这个衣柜里的制服才能被选中；把制服拿走，次日就不再生效（据 AgriWardrobe.cs:231-242；据 AgriWardrobe.cs:207-229）。
- 换装只在次日清晨结算：白天选的衣服当天不生效，中午想换行当也要等明早；同时只穿一套（据 AgriWardrobe.cs:118；据 AgriWardrobe.cs:207-229；据 AgriTailoringManualText.cs:52）。
- 效果按「今天穿的是哪套、什么品质」当天定死，之后不再随衣柜变动（据 AgriUniformDayRules.cs:8-19）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 纤维加工机售价 | 300 | 否 | 据 AgriFiberMachine.cs:302 |
| 纤维加工机占格 | 3×3 | 否 | 据 AgriFiberMachine.cs:301 |
| 纤维加工机每轮耗电 | 10 | 是（效率模组降低） | 据 AgriFiberMachine.cs:307 |
| 纤维加工机基础处理次数 | 1 | 是（性能加成每 +50% 加 1 次） | 据 AgriFiberMachine.cs:308-311；据 AgriFiberRules.cs:83-86 |
| 纤维加工机原料区 | 9×6（可滚动） | 否 | 据 AgriFiberMachine.cs:272 |
| 纤维加工机成品区 | 9×6 | 否 | 据 AgriFiberMachine.cs:276 |
| 纤维加工机模组槽 | 仅通用模组 | 否 | 据 AgriFiberMachine.cs:337 |
| 基础布料成本 | 韧棉纤维 3 | 否 | 据 AgriFiberRules.cs:21 |
| 高级布料成本 | 韧棉纤维 5、空气藻 3 | 否 | 据 AgriFiberRules.cs:22 |
| 奢侈布料成本 | 韧棉纤维 5、空气藻 3、电浆草叶 3 | 否 | 据 AgriFiberRules.cs:23 |
| 高级绷带成本 | 韧棉纤维 3、止血藤 2 | 否 | 据 AgriFiberRules.cs:24 |
| 复合敷料成本 | 韧棉纤维 5、止血藤 5、医疗用品（普通）1 | 否 | 据 AgriFiberRules.cs:25 |
| 塑脂成型门槛 | 300 点塑脂换 1 份打印耗材 | 否 | 据 AgriFiberRules.cs:26；据 AgriFiberRules.cs:132-143 |
| 布料基础价 | 基础 150／高级 400／奢侈 600 | 否 | 据 AgriFiberRules.cs:17 |
| 布料品质售价 | 普通 100%／优秀 120%／完美 150% | 随品质 | 据 AgriFiberRules.cs:117-118 |
| 高级绷带售价 | 240 | 否 | 据 AgriFiberRules.cs:17；据 AgriFiberRules.cs:113-116 |
| 复合敷料售价 | 每份 120，满 5 次 600 | 随剩余次数 | 据 AgriFiberRules.cs:109-112 |
| 复合敷料使用次数 | 5 | 否 | 据 AgriFiberItems.cs:124-127 |
| 布料品质点数上限 | 200 | 否 | 据 AgriFiberRules.cs:88-91 |
| 原料尺寸品质加成 | 小型 −20／标准 0／大型 +20／巨大 +50 | 由投料决定 | 据 AgriFiberRules.cs:56-63 |
| 品质掷骰规则 | 点数每 100 升 1 级，余数按百分比再升 1 级，封顶完美 | 随点数 | 据 AgriFiberRules.cs:93-101 |
| 布料占格 | 2×3 | 否 | 据 AgriFiberItems.cs:108 |
| 高级绷带占格 | 1×2 | 否 | 据 AgriFiberItems.cs:112 |
| 复合敷料占格 | 2×2 | 否 | 据 AgriFiberItems.cs:112 |
| 缝纫工艺解锁费用 | 800 | 否 | 据 AgriTailoringAccess.cs:32 |
| 缝纫工艺前置节点 | `RETIRED_FARMER` | 否 | 据 AgriTailoringAccess.cs:36 |
| 缝纫机售价 | 500 | 否 | 据 AgriSewingMachine.cs:62 |
| 缝纫机占格 | 3×3 | 否 | 据 AgriSewingMachine.cs:58 |
| 缝纫机原料区 | 10×16 | 否 | 据 AgriSewingMachine.cs:35 |
| 缝纫机成品区 | 10×8 | 否 | 据 AgriSewingMachine.cs:39 |
| 制服套数 | 9 | 否 | 据 AgriTailoringRules.cs:8-19 |
| 每套制服工序数 | 基础 3／高级 5／奢侈 7 | 由档位决定 | 据 UniformRecipe.cs:21-56 |
| 每道工序耗电 | 裁剪 0、校准 0，其余 10 | 否 | 据 AgriTailoringRules.cs:71-78 |
| 整件制服耗电 | 基础 20／高级 30／奢侈 50 | 由档位决定 | 据 AgriTailoringRules.cs:71-78 |
| 整件制服过夜数 | 基础 1／高级 2／奢侈 3 | 由档位决定 | 据 AgriTailoringRules.cs:53-60 |
| 成衣基础工钱 | 基础 300／高级 500／奢侈 1000 | 否 | 据 AgriTailoringRules.cs:49 |
| 成衣品质价格乘数 | 普通 ×1／优秀 ×1.2／完美 ×1.5 | 随品质 | 据 AgriTailoringRules.cs:50 |
| 品级权重 | 布料 0.4、小游戏 0.6 | 否 | 据 AgriTailoringRules.cs:23-31 |
| 品级阈值 | 低于 65 普通；65 起优秀；90 起完美 | 否 | 据 AgriTailoringRules.cs:23-31 |
| 单件布料记分 | 普通 60／优秀 80／完美 100 | 随布料品质 | 据 TailorMaterialPlan.cs:120 |
| 小游戏评分 | 裁剪 100 − 偏差率×500；缝合 命中分/18×100；校准 100 − 三项误差和×100/150 | 随操作 | 据 TailorGameState.cs:80 |
| 缝合针数 | 18 | 否 | 据 TailorGameState.cs:55 |
| 校准可检查次数 | 5 | 否 | 据 AgriTailoringGameWindow.cs:559 |
| 返工耗材 | 重裁 同级布料 1／重缝 打印耗材 1／重校 普通电子元件 1 | 否 | 据 TailorView.cs:161 |
| 制服效果缩放 | 普通 ×1／优秀 ×1.5／完美 ×2 | 随品质 | 据 AgriTailoringRules.cs:34-45 |
| 制服占格 | 2×4 | 否 | 据 AgriUniformItems.cs:59 |
| 衣柜售价 | 300 | 否 | 据 AgriWardrobe.cs:83 |
| 衣柜占格 | 3×4 | 否 | 据 AgriWardrobe.cs:80 |
| 衣柜容量 | 30 件 | 否 | 据 AgriWardrobe.cs:84 |
| 工业化处理解锁费用 | 500 | 否 | 据 AgriIndustry.cs:161 |
| 工业化处理前置节点 | `RETIRED_FARMER` | 否 | 据 AgriIndustry.cs:165 |

## 相关物品

- [[agri_fiber_processor]] —— 纤维加工机，六种模式纺布料、绷带、敷料与塑脂。
- [[agri_fiber_manual]] —— 纤维加工机的使用说明，开界面时自动放在便签槽里。
- [[agri_fabric_basic]] —— 基础布料，九套制服里基础档的用料。
- [[agri_fabric_advanced]] —— 高级布料，高级档用料，也用于奢侈档的衬层。
- [[agri_fabric_luxury]] —— 奢侈布料，奢侈档用料，本身算奢侈品。
- [[agri_bandage_advanced]] —— 高级绷带，一次性包扎，止血藤加韧棉纤维。
- [[agri_dressing_composite]] —— 复合敷料，五次用量的拾荒防护。
- [[agri_sewing_machine]] —— 缝纫机，制服制作与返工都在这里。
- [[agri_wardrobe]] —— 衣柜，存放并选定制服。
- [[agri_tailoring_manual]] —— 《老裁缝的制衣笔记》，十五页的制衣说明。
- [[agri_rat_hide]] —— 老鼠皮，畜牧者制服的装配材料。
- [[agri_fleece]] —— 卷绒，多套制服的装配材料。
- [[agri_grainbird_feather]] —— 穗羽，畜牧者、园艺师与采购经理制服要用。
- [[agri_shorthog_hide]] —— 短角豚皮，多套制服的装配材料。

## 相关页面

- [种植与作物](agri-crops.html) —— 布料与药布用的空气藻、电浆草叶、止血藤都从这里来。
- [养殖与牲畜](agri-livestock.html) —— 卷绒、穗羽、短角豚皮是制服装配材料的来源。
- [料理与餐包](agri-cooking.html) —— 厨师制服加成的作用对象。
- [香水与植物化学](agri-perfume.html) —— 化学家制服加成的作用对象。
- [深空当铺／可能是牧场物语](../mods/agri_expansion.html) —— mod 导航页，其余机制线从这里进入。
