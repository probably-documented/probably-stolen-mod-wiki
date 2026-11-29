---
item_id: 'gf_volcanic_fish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '与成熟雄鱼同缸会受精；受精卵放进养殖设施可孵出火山鱼鱼苗，孵化时把母本等级与父本血统写到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop.Mod.Aquaculture/FishBreedingAttributes.cs:80-103; TackleShop/NativeFishFarmRuntime.cs:104-140'
  - type: 'eat'
    text: '未受精的火山鱼卵是食物，热量 60 千卡；火山鱼不是医疗鱼卵（roeIsMedical=false），吃下去没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-24'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可以当普通食材卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '成体火山鱼产卵'
    detail: '养殖设施里的成熟雌鱼隔夜产卵，并记录母本等级与血统；火山鱼 BreedChance=24，终端档案标「可繁殖」（据 Fishing.Fish.profiles.json:297-350; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_volcanic_fish'
  - 'gf_volcanic_fish_fry'
  - 'gf_volcanic_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.sprites.json:310-312）'
---
