---
title: 料理与餐包
mod: agri_expansion
---

*适用版本：深空当铺／可能是牧场物语（agri_expansion）v2.0.12*

料理线把种出来的作物和养出来的肉、蛋、奶做成盒饭与饮品：一台料理机按已学会的配方即时出餐，配方靠一张张食谱便签学，《灶边食谱簿》只收录学过的做法；另有一台手动食品打包台，把肉、鱼、菜按类别压成 2×3 的餐包。两条线都不耗电、不需要过夜（据 AgriCookingMachine.cs:357；据 AgriFoodMachine.cs:258）。

## 触发条件

- 触发时机：在升级树里购买「料理工艺」（`agri_expansion.COOKING`）后领取料理机与起始配方（据 AgriCookingAccess.cs:45-57；据 AgriCookingAccess.cs:68）。
- 前置条件：该升级的前置节点是 `RETIRED_FARMER`，费用 600（据 AgriCookingAccess.cs:49；据 AgriCookingAccess.cs:53）。
- 解锁时赠送：料理机 ×1、《灶边食谱簿》×1、三张家常食谱（阔叶炒菇、营养果肉饼、青菜肉饭），外加自动学会的「脆瓜清饮」（据 AgriCookingAccess.cs:55；据 AgriCookingRules.cs:43；据 AgriCookingRules.cs:54）。
- 重复购买：已拥有料理机或食谱簿时，博士柜台会补售这两件（据 AgriCookingAccess.cs:99-106）。
- 制作本身没有冷却或耗电，只要原料齐、成品区有位置，点一次做一次（据 AgriCookingMachine.cs:357；据 AgriCookingMachine.cs:204-221）。
- 概率与判定：双份与「厨师加一份」都在点「制作」时才掷骰（据 AgriCookingProduction.cs:175-180）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 学配方 | 使用食谱便签，翻开的纸页上点「学习这道菜」，便签消耗 1 张，配方写进存档 | 已经学会的便签按钮显示「已经学会」，再点不会重复消耗（据 AgriCookingItems.cs:177-196） |
| 2. 选配方 | 料理机「配置」打开菜品单，分普通菜品、精致菜品、奢华菜品、饮品四栏 | 只列出已学会的配方；一栏为空时提示「还没有学会这类菜谱」（据 AgriCookingMachine.cs:140-169；据 AgriCookingMachine.cs:198） |
| 3. 投料 | 原料区只能放可归类的食材或液体容器，农场补料需另开工业化处理 | 每份配方按配料表各取 1 件，优先用投料栏，缺的从绑定农场补（据 AgriCookingMachine.cs:380；据 AgriCookingProduction.cs:139-157；据 AgriCookingMachine.cs:378） |
| 4. 选规格优先 | 「原料优先」按钮在巨大、小、标准、大之间循环，决定同类食材先拿哪一档 | 指定规格不足时自动改用其他规格（据 AgriCookingMachine.cs:232-236；据 AgriCookingMachine.cs:378） |
| 5. 判定份数 | 双份概率按各食材尺寸累加；厨师制服另掷一次「加一份」 | 双份概率封顶 100 时必定双份（据 AgriCookingProduction.cs:172-180） |
| 6. 结算成品 | 生成对应菜品，写入品质、配料、热量与基础价；饮品还要结算水质 | 每件成品不叠放（据 AgriCookingItems.cs:88-126；据 AgriCookingItems.cs:77） |
| 7. 扣料 | 配料表里的原料各扣 1 件，饮品再扣水；扣完为 0 的物件销毁 | 成品区放不下整批时整批不扣料（据 AgriCookingProduction.cs:226-250；据 AgriCookingProduction.cs:262-290） |

规则要点：

- 配料只有 10 类：阔叶菜、赤瓤果、厚荚豆、脆节瓜、营养果、食用菇、黄金穗、倭瓜、肉、鱼；牲畜的三种兽肉也算「肉」，饮品另认咖啡豆、荧光莓与酒葫芦（据 AgriCookingRules.cs:9-11；据 AgriCookingProduction.cs:16-54；据 AgriDrinkRules.cs:24-39）。
- 尺寸分四档（小、标准、大、巨大），对应品质系数 0.5、1、2、3；料理的品质就是各原料系数的平均值（据 AgriCookingRules.cs:67-70；据 AgriCookingProduction.cs:169-171）。
- 双份概率 = 各原料「25 ×（尺寸档位 − 1）」之和，再夹在 0% 到 100% 之间，也就是小 −25、标准 0、大 +25、巨大 +50 个百分点（据 AgriCookingRules.cs:72-75）。
- 厨师制服按当前制服品质把加一份的概率抬到 15%、22.5% 或 30%，同时把成品品质乘以 1.15／1.225／1.3，价格再乘该系数的平方（据 AgriCookingProduction.cs:173-174；据 AgriCookingProduction.cs:191-196；据 AgriWardrobe.cs:244-250；据 AgriTailoringRules.cs:34-45）。
- 饮品每份固定用水 500 mL，水质限普通水、优质水、纯水三档，品质系数分别为 1.0、1.25、1.5；手工供水会保留容器，自动供水取绑定农场的优先提取水质（据 AgriDrinkRules.cs:8；据 AgriDrinkRules.cs:68-77；据 AgriDrinkWater.cs:22-48；据 AgriCookingMachine.cs:357）。
- 同一批水必须同一水质：手工模式下找不到单一水质凑够整批水量就会报错并列出所需毫升数（据 AgriDrinkWater.cs:46-53）。
- 基础价 = 向下取整（向下取整（标准值合计 × 1.2 + 料数加成）× 品质），料数为 2 时加 30、3 时加 60、其余（1 或 4 料）加 100；饮品把水也算作一料（据 AgriCookingRules.cs:77-85；据 AgriCookingProduction.cs:190）。
- 原料的标准值取作物基础价、兽肉标准价或自身价值按尺寸折算，所以大尺寸食材做出来的菜更贵（据 AgriCookingProduction.cs:115-127）。
- 成品热量是各原料热量之和，再按实际份数均分；原料带新鲜度时取最新鲜的一份抄给成品，原料带朊病毒标记时成品也带上（据 AgriCookingProduction.cs:197；据 AgriCookingItems.cs:112-124）。
- 饮品里只有「葫芦莓酿」是酒：带酒精与成瘾物属性、酒精强度 1，其余饮品统一按 500 mL 的可食用份量处理（据 AgriCookingItems.cs:50-59）。
- 制作中途如果原料数量或所属容器发生变化，本次制作回滚，提示「制作未完成，食材已保留」（据 AgriCookingProduction.cs:234-258）。

### 操作步骤

1. 在升级树买下「料理工艺」，回住处收下系统放好的料理机、食谱簿和配方便签。
2. 把便签放进快捷栏使用，翻页读完配料与做法，点底部按钮学习；学过的配方才会出现在料理机的菜品单里。
3. 把食材拖进料理机的原料区，点「配置」挑菜品；想指定食材规格就点「原料优先」循环切换。
4. 界面会实时列出每种配料是「缺少」还是小／标准／大／巨大，以及双份概率、厨师加一份概率、品质与单份基础价（据 AgriCookingMachine.cs:258-273）。
5. 条件满足时点「制作」，成品落在成品区；成品区放不下整批时不会扣料（据 AgriCookingProduction.cs:226-230）。
6. 做好的盒饭与饮品可以直接吃、出售，饮品还能放进外卖终端（据 AgriCookingItems.cs:138）。

## 食谱便签与食谱簿

- 每道菜、每款饮品都有一张对应便签，id 为 `agri_recipe_<配方键>`，贴图沿用游戏本体的便利贴，占 2×2 格，品类是文书（据 CookingRecipe.cs:19；据 AgriCookingItems.cs:144-146）。
- 便签售价按配料数分档：2 料 100、3 料 200、其余（1 料或 4 料）350（据 CookingRecipe.cs:21-47）。
- 便签只从两类来路出现：普通小偷在对话结束时有三成机会上架一张未学会的配方，食物小偷则是必定上架（据 AgriCookingThiefStockPatch.cs:11；据 AgriCookingFoodThiefStockPatch.cs:10；据 AgriCookingAccess.cs:110-120）。
- 《灶边食谱簿》售价 40，占 2×3 格，只收录已经学会的配方；目录每页 16 条，点菜名翻到对应做法页（据 AgriCookbook.cs:36-40；据 AgriCookbook.cs:28-31；据 AgriCookbook.cs:106-126；据 README:11）。

## 餐包（手动食品打包台）

餐包与料理机是两套独立设备：打包台不认配方便签，只按「肉／鱼／菜」的组合选七种成品之一（据 AgriFoodRules.cs:10-21）。

- 七种餐包：纯肉、纯鱼、素菜、肉菜、鱼菜、肉鱼、什锦，成品 id 为 `agri_food_<贴图名>`（据 AgriFoodRules.cs:21-32；据 AgriFoodItems.cs:24-27）。
- 配方要求的每一类原料都至少要有 6 格，按实际占格累计、堆叠按数量折算；少一格就不给打包（据 AgriFoodRules.cs:8；据 AgriFoodRules.cs:141-148）。
- 打包一次吃掉原料区里所选配方涉及类别的全部食材，其他类别留在原处；成品固定 2×3 格（据 AgriFoodMachine.cs:164；据 AgriFoodItems.cs:133）。
- 价格按原料总价值乘倍率后向下取整：单类 1.1、双类 1.3、三类 1.5；原料的美味或难吃特性会计入价值（据 AgriFoodRules.cs:46-90；据 AgriFoodMachine.cs:164）。
- 成品基础价值超过 500 时自动归为奢侈品；热量是原料热量之和（据 AgriFoodItems.cs:190-197；据 AgriFoodRules.cs:123-134）。
- 打包台售价 300，占 3×3 格，品类是家居用品；博士柜台无条件上架（据 AgriFoodMachine.cs:162；据 AgriFoodMachine.cs:252-255；据 ModEntry.cs:57）。
- 输出区必须留出 2×3 空间，否则「输出区需要留出2×3格空间，原料未消耗」（据 AgriFoodProduction.cs:56-60）。
- 肉、鱼、菜的判定：原版肉块及带肉类标记的食物算肉；鱼肉、鳗鱼肉等切块算鱼；荧光莓、填料草、可食用菌、酿酒果实与倭瓜算菜；活鱼、整只动物、种子、化学用途植物和已打包餐包不能投入（据 AgriFoodItems.cs:16-22；据 AgriFoodItems.cs:51-83；据 AgriFoodMachine.cs:164）。
- 开通「工业化处理」（500）并绑定供料农场、打开自动补料后，打包台会先用手头原料、缺的从农场仓库按许可与保留量扣除；默认关闭（据 AgriIndustry.cs:159；据 AgriIndustry.cs:64-68；据 AgriIndustry.cs:622-640；据 AgriFoodMachine.cs:164）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 料理工艺解锁费用 | 600 | 否 | 据 AgriCookingAccess.cs:49 |
| 料理工艺前置节点 | `RETIRED_FARMER` | 否 | 据 AgriCookingAccess.cs:53 |
| 解锁赠送 | 料理机、灶边食谱簿、3 张食谱、脆瓜清饮配方 | 否 | 据 AgriCookingAccess.cs:55；据 AgriCookingRules.cs:43 |
| 料理机售价 | 400 | 否 | 据 AgriCookingMachine.cs:353 |
| 料理机占格 | 3×3 | 否 | 据 AgriCookingMachine.cs:352 |
| 料理机原料区 | 界面标注 9×12 | 否 | 据 AgriCookingMachine.cs:342 |
| 料理机成品区 | 9×6 | 否 | 据 AgriCookingMachine.cs:333 |
| 配方总数 | 46（36 道料理 + 10 款饮品） | 否 | 据 README:10；据 AgriCookingRules.cs:15；据 AgriLivestockCooking.cs:12；据 AgriDrinkRules.cs:12；据 AgriLivestockCooking.cs:30 |
| 基础料理数 | 24 | 否 | 据 AgriCookingRules.cs:15-41 |
| 牲畜料理数 | 12 | 否 | 据 AgriLivestockCooking.cs:12-25 |
| 饮品数 | 10（8 基础 + 2 奶饮） | 否 | 据 AgriDrinkRules.cs:12-22；据 AgriLivestockCooking.cs:30-32 |
| 菜品单分栏 | 普通／精致／奢华／饮品 | 否 | 据 AgriCookingMachine.cs:140 |
| 每份配方消耗 | 每类配料各 1 件 | 否 | 据 AgriCookingProduction.cs:245-250 |
| 食谱便签售价 | 2 料 100／3 料 200／其余 350 | 否 | 据 CookingRecipe.cs:21-47 |
| 食谱便签占格 | 2×2 | 否 | 据 AgriCookingItems.cs:145 |
| 食谱簿售价 | 40 | 否 | 据 AgriCookbook.cs:39 |
| 食谱簿占格 | 2×3 | 否 | 据 AgriCookbook.cs:37 |
| 食谱簿每页条目 | 16 条 | 否 | 据 AgriCookbook.cs:116 |
| 食材尺寸系数 | 小 0.5／标准 1／大 2／巨大 3 | 否 | 据 AgriCookingRules.cs:67-70 |
| 双份概率 | 每件小 −25／标准 0／大 +25／巨大 +50 个百分点，合计限 0%–100% | 随食材与规格优先变化 | 据 AgriCookingRules.cs:72-75 |
| 厨师制服加一份概率 | 15%／22.5%／30% | 随制服品质 | 据 AgriCookingProduction.cs:173-174；据 AgriTailoringRules.cs:34-45 |
| 厨师制服品质乘数 | ×1.15／×1.225／×1.3 | 随制服品质 | 据 AgriCookingProduction.cs:191-196 |
| 饮品每份用水 | 500 mL | 否 | 据 AgriDrinkRules.cs:8；据 AgriDrinkWater.cs:22 |
| 水质品质系数 | 普通 1.0／优质 1.25／纯水 1.5 | 否 | 据 AgriDrinkRules.cs:68-77 |
| 料数价格加成 | 2 料 +30／3 料 +60／其余 +100 | 否 | 据 AgriCookingRules.cs:79-84 |
| 成品价格公式 | 向下取整（向下取整（标准值合计 × 1.2 + 料数加成）× 品质） | 由原料与品质决定 | 据 AgriCookingRules.cs:77-85 |
| 成品热量 | 原料热量之和，按份均分 | 由原料决定 | 据 AgriCookingProduction.cs:197；据 AgriCookingItems.cs:112 |
| 小偷出售食谱几率 | 30% | 否 | 据 AgriCookingThiefStockPatch.cs:11 |
| 食物小偷出售食谱几率 | 100% | 否 | 据 AgriCookingFoodThiefStockPatch.cs:10 |
| 餐包配方数 | 7 | 否 | 据 AgriFoodRules.cs:10-21 |
| 餐包每类原料下限 | 6 格 | 否 | 据 AgriFoodRules.cs:8；据 AgriFoodRules.cs:141-148 |
| 餐包价格倍率 | 单类 1.1／双类 1.3／三类 1.5 | 否 | 据 AgriFoodRules.cs:46-90 |
| 餐包占格 | 2×3 | 否 | 据 AgriFoodItems.cs:133 |
| 餐包奢侈品阈值 | 基础价值 > 500 | 否 | 据 AgriFoodItems.cs:190-197 |
| 打包台售价 | 300 | 否 | 据 AgriFoodMachine.cs:162 |
| 打包台占格 | 3×3 | 否 | 据 AgriFoodMachine.cs:253 |
| 打包输出所需空间 | 2×3 | 否 | 据 AgriFoodProduction.cs:56-60 |
| 工业化处理解锁费用 | 500 | 否 | 据 AgriIndustry.cs:159 |

## 相关物品

- [[agri_cooking_machine]] —— 料理机，按已学配方即时出盒饭与饮品。
- [[agri_cookbook]] —— 灶边食谱簿，只收录已学会的配方。
- [[agri_recipe_leaf_mushroom]] —— 起始三张食谱之一，阔叶菜配食用菇的家常炒菜。
- [[agri_recipe_drink_crisp]] —— 解锁料理工艺时自动学会的脆瓜清饮配方，不必读便签。
- [[agri_dish_leaf_mushroom]] —— 料理机产出的盒饭之一，价格与品质随投料变化。
- [[agri_dish_drink_gourd_berry]] —— 唯一带酒精的饮品，含酒葫芦与荧光莓。
- [[agri_food_packer]] —— 手动食品打包台，把肉、鱼、菜压成餐包。
- [[agri_food_packer_manual]] —— 打包台的使用说明，随机器附在便签槽里。
- [[agri_food_meal_mixed]] —— 肉、鱼、菜齐全的什锦餐包。

## 相关页面

- [种植与作物](agri-crops.html) —— 料理与餐包用到的蔬菜、谷物与果实都从这里来。
- [深空当铺／可能是牧场物语](../mods/agri_expansion.html) —— mod 导航页，其余机制线从这里进入。
