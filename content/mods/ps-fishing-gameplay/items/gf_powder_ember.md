---
item_id: 'gf_powder_ember'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '放进药剂合成器的备料区，按每 3 毫克折 1 微升药液组分参与配比；一批只占一个物品格，可以只取用一部分，余量继续留在粉末批次里'
    source: '据 TackleShop/ReagentMachineView.cs:112-116; TackleShop/ReagentPreparationService.cs:18-40; TackleShop/NativeFishReagentInput.cs:73-88'
  - type: 'use'
    text: '药性为兴奋，伴随躁动与失眠；梦帽提取物加矿物质可调和躁动、加蛋白质可调和失眠，成剂可卖给要兴奋效果的顾客'
    source: '据 TackleShop/ReagentElementGuideService.cs:20,24; TackleShop/PotionCustomerCore.cs:94-100'
  - type: 'use'
    text: '直接拖到液体容器上会溶解成带来源记录的药液组分，容器颜色随粉末成分改变'
    source: '据 TackleShop/NativeFishReagentInput.cs:73-88; TackleShop/FishPowderChemistryRuntime.cs:214-224'
sources:
  - source: '旧存档的鱼杂粉碎机批次'
    detail: '火山鱼、赤尾鱼、太空火箭鱼、光鱼、铁氧体水母的鱼杂磨成兴奋粉；普通鱼杂每克出 250 毫克粉，大白鲨每克只出 10 毫克，每公斤原料耗 1 点电。现版本粉碎机停用，只结算旧存档里已排队的批次（据 Fishing.Items.powder.json:22-47; TackleShop.Logic.Powder/PowderProductionRules.cs:14-30; TackleShop/PowderMachineView.cs:185）'
  - source: '现版本的替代做法（不产出粉末）'
    detail: '鱼杂进原版搅拌机后直接变成容器里的兴奋药液组分，不会产出可搬运的粉末物品（据 TackleShop/NativeFishReagentInput.cs:52-71）'
related:
  - 'gf_volcanic_fish'
  - 'gf_space_rocket_fish'
  - 'gf_redtail_fish'
  - 'gf_powder_tide'
notes: '价格 1，占 1×1 格，类型 MEDICAL（加载时从 SUBSTANCE 去掉）；不堆叠；旧批次价值按每公斤 40 计（据 Fishing.Items.powder.json:95-116; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:9-18; TackleShop/FishPowderChemistryRuntime.cs:275-283,481; TackleShop.Logic.Items/PowderMillRules.cs:44-45）'
---
