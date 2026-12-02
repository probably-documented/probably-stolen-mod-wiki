---
item_id: 'gf_niorun_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精；受精卵放进养殖设施会孵出尼奥伦鱼苗，养殖周期按 0/1/4/8/15/40 天推进'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-165'
  - type: 'eat'
    text: '未受精的尼奥伦鱼卵是食物，热量 60 千卡；尼奥伦不是医疗鱼卵（roeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23'
sources:
  - source: '成体尼奥伦产卵'
    detail: '养殖里的成熟雌鱼每晚产卵 120 克、卵占体重比 15%；产卵时记录母本等级与血统，孵化后写进鱼苗（据 Fishing.Fish.profiles.json:1418-1476; TackleShop/NativeFishFarmRuntime.cs:104-145）'
related:
  - 'gf_niorun'
  - 'gf_niorun_fry'
  - 'gf_niorun_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，不是医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-23）'
---
