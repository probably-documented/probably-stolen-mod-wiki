---
item_id: 'gf_ferrite_jellyfish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精；受精卵放进养殖设施会孵出铁氧体水母鱼苗，孵化时还会把亲本等级与血统记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-160'
  - type: 'eat'
    text: '未受精的铁氧体水母卵是食物，热量 60 千卡；铁氧体水母不是医疗鱼卵（RoeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23; Fishing.Fish.profiles.json:990-996'
sources:
  - source: '成体铁氧体水母产卵'
    detail: '养殖设施里的成熟雌鱼会产卵，产卵时记录母本等级与血统；铁氧体水母卵是 60 千卡的可食用鱼卵，不是医疗鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_ferrite_jellyfish'
  - 'gf_ferrite_jellyfish_fry'
  - 'gf_ferrite_jellyfish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格（沿用原版电鳗鱼卵贴图），类型 FOOD，热量 60；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗；鱼种 BreedChance=20（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.profiles.json:990-996; Fishing.Fish.sprites.json:207-212）'
---
