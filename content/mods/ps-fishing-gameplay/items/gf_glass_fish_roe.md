---
item_id: 'gf_glass_fish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '与成熟雄鱼同缸会受精；受精卵放进养殖设施可孵出玻璃鱼鱼苗，孵化时把亲本等级与血统写到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-140'
  - type: 'eat'
    text: '未受精的玻璃鱼卵是食物，热量 60 千卡；玻璃鱼不是医疗鱼卵（roeIsMedical=false），吃下去没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可以当普通食材卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '成体玻璃鱼产卵'
    detail: '养殖设施里的成熟雌鱼隔夜产卵，并记录母本等级与血统；玻璃鱼 BreedChance=20，终端档案标「可繁殖」（据 Fishing.Fish.profiles.json:415-453; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_glass_fish'
  - 'gf_glass_fish_fry'
  - 'gf_glass_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.sprites.json:214-219）'
---
