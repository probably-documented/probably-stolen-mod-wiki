---
item_id: 'gf_muspels_son_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '未受精的鱼卵是普通食物，热量 60 千卡；它不是医疗鱼卵（roeIsMedical=false），吃下去没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-24'
  - type: 'process'
    text: '和同缸成熟雄鱼受精后带 FISH_FERTILIZED_TAG，放进养殖设施可孵出穆斯贝尔之子鱼苗；孵化时亲本品级按 25% 降 / 50% 平 / 25% 升传给鱼苗'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:104-140; TackleShop/FishingQualityRuntime.cs:109-111'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可以当食材或廉价鱼卵卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '养殖设施里成体穆斯贝尔之子产卵'
    detail: '成熟雌鱼产卵时记录母本等级与血统；该鱼种繁殖率 20%，鱼卵是 60 千卡的可食用鱼卵（据 TackleShop/NativeFishFarmRuntime.cs:104-126; TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.profiles.json:1300-1340）'
related:
  - 'gf_muspels_son'
  - 'gf_muspels_son_fry'
  - 'gf_muspels_son_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60；非医疗鱼卵，没有 ITEM_MEDICAL_TAG；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-24; Fishing.Fish.sprites.json:244-249）'
---
