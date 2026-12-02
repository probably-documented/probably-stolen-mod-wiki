---
item_id: 'gf_powder_spectral'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '把批次放进药剂合成器备料区，按每 3 毫克折 1 微升解毒组分；与其他粉末混配时仍按各自来源计数，不会互相顶掉'
    source: '据 TackleShop/ReagentMachineView.cs:112-116; TackleShop/ReagentPreparationService.cs:18-40; TackleShop/FishPowderOriginRuntime.cs:140-175'
  - type: 'use'
    text: '药性为解毒，伴随恶心；只解药性、不会清除药液污染，蛋白质加矿物质可调和恶心'
    source: '据 TackleShop/ReagentElementGuideService.cs:20,24,26'
  - type: 'use'
    text: '也可溶于水容器；点名要解毒的药剂顾客，其副作用容忍上限比其他药性宽（39 对 19），多效果混配时更不容易被判不合格'
    source: '据 TackleShop/NativeFishReagentInput.cs:73-88; TackleShop/PotionCustomerCore.cs:94-100'
sources:
  - source: '旧存档的鱼杂粉碎机批次'
    detail: '彩虹鱼、星星豚、净水鱼的鱼杂磨成净化粉；普通鱼杂每克出 250 毫克，大白鲨每克 10 毫克，每公斤原料耗 1 点电。现版本粉碎机停用，仅旧存档排队批次仍会结算（据 Fishing.Items.powder.json:22-47; TackleShop.Logic.Powder/PowderProductionRules.cs:14-30; TackleShop/PowderMachineView.cs:185）'
  - source: '现版本的替代做法（不产出粉末）'
    detail: '同三种鱼的鱼杂直接进原版搅拌机可得到解毒组分，产物为液体而非粉末物品（据 TackleShop/NativeFishReagentInput.cs:52-71）'
related:
  - 'gf_purifier_fish'
  - 'gf_rainbow_fish'
  - 'gf_star_puffer'
  - 'gf_powder_blossom'
notes: '价格 1，占 1×1 格，类型 MEDICAL（加载时从 SUBSTANCE 去掉）；不堆叠；旧批次价值按每公斤 40 计（据 Fishing.Items.powder.json:117-138; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:9-18; TackleShop/FishPowderChemistryRuntime.cs:275-283,481; TackleShop.Logic.Items/PowderMillRules.cs:44-45）'
---
