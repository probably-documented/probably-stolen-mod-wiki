---
item_id: 'gf_powder_blossom'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '放进药剂合成器的备料区（鱼粉 / 助剂），按每 3 毫克折 1 微升药液组分参与配比；纯度决定有效成分与鱼杂残渣的比例，剩余克数显示在物品提示里'
    source: '据 TackleShop/ReagentMachineView.cs:112-116; TackleShop/ReagentPreparationService.cs:18-40; TackleShop/NativeFishReagentInput.cs:73-88; TackleShop/FishPowderChemistryRuntime.cs:275-283'
  - type: 'use'
    text: '药性为修复，伴随乏力；药效越强自身负担越大，可用糖加蛋白质的定向调和减轻乏力，再灌进空针管交给点名要修复效果的药剂顾客'
    source: '据 TackleShop/ReagentElementGuideService.cs:20,24; TackleShop/PotionCustomerCore.cs:94-100'
  - type: 'use'
    text: '也可直接拖到液体容器上溶解（即描述里的可加入水中），把组分并进容器并保留来源鱼记录'
    source: '据 TackleShop/NativeFishReagentInput.cs:73-88; TackleShop/FishPowderOriginRuntime.cs:140-175'
sources:
  - source: '旧存档的鱼杂粉碎机批次'
    detail: '落芙鳞、小黄鱼、沙丁鱼、大黄鱼、鼠鱼、黑鱼的鱼杂都磨成修复粉；普通鱼杂出粉率 25%（250 毫克/克），大白鲨只有 1%（10 毫克/克），每 1 公斤原料耗 1 点电。现版本粉碎机已停用，这套配方只对旧存档里已排队的批次生效（据 Fishing.Items.powder.json:22-47; TackleShop.Logic.Powder/PowderProductionRules.cs:14-30; TackleShop/PowderMachineView.cs:185）'
  - source: '现版本的替代做法（不产出粉末）'
    detail: '把鱼杂直接放进搅拌机可得到同一药液组分，但产物是容器里的液体，不会生成粉末物品（据 TackleShop/NativeFishReagentInput.cs:52-71）'
related:
  - 'gf_powder_tide'
  - 'gf_powder_spectral'
  - 'gf_lofurin'
  - 'gf_reagent_synthesizer'
notes: '价格 1，占 1×1 格，类型 MEDICAL（加载时从 SUBSTANCE 去掉）；每批不堆叠；旧批次价值按每公斤 40 计（据 Fishing.Items.powder.json:73-94; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:9-18; TackleShop/FishPowderChemistryRuntime.cs:275-283,481; TackleShop.Logic.Items/PowderMillRules.cs:44-45）'
---
