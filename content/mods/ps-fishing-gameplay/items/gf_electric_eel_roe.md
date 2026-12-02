---
item_id: 'gf_electric_eel_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精；受精卵放进养殖设施会孵出光鱼鱼苗，孵化时把亲本等级与血统记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-160'
  - type: 'eat'
    text: '鱼卵是食物，热量 60 千卡；光鱼不是医疗鱼卵（RoeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23; Fishing.Fish.profiles.json:405'
  - type: 'limit'
    text: '带 FISH_ROE_TAG，罐装流程拒绝鱼卵，只能吃、孵或留在养殖设施里'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108'
sources:
  - source: '成体光鱼产卵'
    detail: '养殖设施里的成熟雌鱼会产卵，产卵时把母本等级与血统记录到卵上；光鱼卵是 60 千卡的可食用鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_electric_eel'
  - 'gf_electric_eel_fry'
  - 'gf_electric_eel_fillet'
  - 'gf_conductive_tendon'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.sprites.json:209-210）'
---
