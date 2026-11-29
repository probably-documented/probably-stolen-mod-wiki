---
item_id: 'gf_large_yellow_croaker_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精；受精卵（FISH_FERTILIZED_TAG）放进养殖设施会孵出大黄鱼鱼苗，孵化时把亲本等级与血统记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-140'
  - type: 'eat'
    text: '未受精的鱼卵是食物，热量 60 千卡；大黄鱼不是医疗鱼卵（RoeIsMedical=false），吃下去没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23; Fishing.Fish.profiles.json:169'
  - type: 'limit'
    text: '带 FISH_ROE_TAG，罐装流程拒绝鱼卵；未受精时能当食材，受精后只能拿去孵化'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '成体大黄鱼产卵'
    detail: '养殖设施里的成熟雌鱼会产卵，并把母本等级与血统记录到卵上；大黄鱼 BreedChance=32、可入缸繁殖，产卵量待补充（据 TackleShop/NativeFishFarmRuntime.cs:104-126; Fishing.Fish.profiles.json:153-170）'
related:
  - 'gf_large_yellow_croaker'
  - 'gf_large_yellow_croaker_fry'
  - 'gf_yellow_croaker_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.sprites.json:232-233）'
---
