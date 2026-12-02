---
item_id: 'gf_blue_crystal_fish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精；受精卵放进养殖设施会孵出蓝晶鱼鱼苗，孵化时还会把亲本等级记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-140'
  - type: 'eat'
    text: '未受精的蓝晶鱼卵是食物，热量 60 千卡；蓝晶鱼不是医疗鱼卵（roeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23'
sources:
  - source: '成体蓝晶鱼产卵'
    detail: '养殖设施里的成熟雌鱼会产卵，产卵时记录母本等级与血统；蓝晶鱼卵是 60 千卡的可食用鱼卵，不是医疗鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_blue_crystal_fish'
  - 'gf_blue_crystal_fish_fry'
  - 'gf_blue_crystal_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14）'
---
