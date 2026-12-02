---
item_id: 'gf_powder_nightmare'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在药剂合成器备料区按毫克取用，每 3 毫克折 1 微升镇静组分；纯度高时有效成分多，杂质进鱼杂残渣，可先用过滤器处理原料'
    source: '据 TackleShop/ReagentPreparationService.cs:18-40; TackleShop/NativeFishReagentInput.cs:73-88; TackleShop/FishPowderChemistryRuntime.cs:275-283'
  - type: 'use'
    text: '药性为镇静，伴随嗜睡；咖啡因加糖可定向调和嗜睡，与兴奋粉同方属于强冲突，调和剂只能缓解冲突、不能清除污染'
    source: '据 TackleShop/ReagentElementGuideService.cs:20,24,26'
  - type: 'use'
    text: '拖进液体容器会直接溶解并带上来源鱼；药剂顾客会按初级到高级点名要镇静效果，浓度与纯度共同决定能否达到要求的等级'
    source: '据 TackleShop/NativeFishReagentInput.cs:73-88; TackleShop/PotionCustomerCore.cs:60-100'
sources:
  - source: '旧存档的鱼杂粉碎机批次'
    detail: '蓝晶鱼、金鱼、拉恩的噩梦、尼奥伦、玻璃鱼的鱼杂磨成镇静粉；普通鱼杂 25% 出粉率，大白鲨 1%，每 1 公斤原料耗 1 点电。现版本粉碎机停用，只对旧存档已排队批次生效（据 Fishing.Items.powder.json:22-47; TackleShop.Logic.Powder/PowderProductionRules.cs:14-30; TackleShop/PowderMachineView.cs:185）'
  - source: '现版本的替代做法（不产出粉末）'
    detail: '把对应鱼杂放进原版搅拌机，镇静组分直接进入容器，不生成粉末物品（据 TackleShop/NativeFishReagentInput.cs:52-71）'
related:
  - 'gf_blue_crystal_fish'
  - 'gf_goldfish'
  - 'gf_rans_nightmare'
  - 'gf_powder_ember'
notes: '价格 1，占 1×1 格，类型 MEDICAL（加载时从 SUBSTANCE 去掉）；不堆叠；旧批次价值按每公斤 40 计（据 Fishing.Items.powder.json:51-72; TackleShop.Mod.Items.Setup/ItemCategoryUpgrade.cs:9-18; TackleShop/FishPowderChemistryRuntime.cs:275-283,481; TackleShop.Logic.Items/PowderMillRules.cs:44-45）'
---
