---
item_id: 'gf_powder_tide'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '放进药剂合成器备料区，按每 3 毫克折 1 微升强化组分；同一批粉末可分多次取用，剩余量不会因为换配方而清空'
    source: '据 TackleShop/ReagentMachineView.cs:112-116; TackleShop/ReagentPreparationService.cs:18-40; TackleShop/NativeFishReagentInput.cs:73-88'
  - type: 'use'
    text: '药性为强化，同时带来口渴与乏力两种负担；糖加矿物质调口渴、糖加蛋白质调乏力，两项都要各自备料'
    source: '据 TackleShop/ReagentElementGuideService.cs:20,24; TackleShop/PotionCustomerCore.cs:94-100'
  - type: 'use'
    text: '也能直接溶进液体容器；作为来源鱼记录的一部分，成品药剂会显示这条粉来自哪种鱼'
    source: '据 TackleShop/NativeFishReagentInput.cs:73-88; TackleShop/FishPowderOriginRuntime.cs:276-296'
sources:
  - source: '旧存档的鱼杂粉碎机批次'
    detail: '独角剑鱼、黄金鱼、穆斯贝尔之子、无支祁、大白鲨、帝王赤甲蟹的鱼杂磨成强化粉；帝王赤甲蟹当前分解不产鱼杂，这条映射要有对应鱼杂才生效。现版本粉碎机停用，只结算旧存档排队批次（据 Fishing.Items.powder.json:22-47; TackleShop/ReagentElementGuideService.cs:21; TackleShop/PowderMachineView.cs:185）'
  - source: '现版本的替代做法（不产出粉末）'
    detail: '上述鱼种的鱼杂进原版搅拌机直接产出强化组分，不会生成粉末物品（据 TackleShop/NativeFishReagentInput.cs:52-71）'
related:
  - 'gf_horned_swordfish'
  - 'gf_golden_fish'
  - 'gf_great_white_shark'
  - 'gf_powder_nightmare'
notes: '价格 1，占 1×1 格，类型 MEDICAL（加载时从 SUBSTANCE 去掉）；不堆叠；旧批次价值按每公斤 40 计（据 Fishing.Items.powder.json:139-160; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:9-18; TackleShop/FishPowderChemistryRuntime.cs:275-283,481; TackleShop.Logic.Items/PowderMillRules.cs:44-45）'
---
