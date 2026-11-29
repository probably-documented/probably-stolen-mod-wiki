---
item_id: 'gf_ratfish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精；受精卵放进养殖设施会孵出鼠鱼鱼苗，孵化时把母本等级与血统记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:128-160'
  - type: 'eat'
    text: '鱼卵是食物，热量 60 千卡；鼠鱼不是医疗鱼卵（roeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23; Fishing.Fish.profiles.json:936'
  - type: 'limit'
    text: '带 FISH_ROE_TAG，罐装流程直接拒绝鱼卵；可以吃、孵，也可以按 30 信用点直接卖掉'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108; TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14'
sources:
  - source: '抱卵的鼠鱼'
    detail: '鱼卵随鱼种登记：价格 30、60 千卡、非医疗；捕获时带「带籽」词条的鱼会进入原生抱卵状态，养殖雌鱼产卵时还会把母本等级与血统记到卵上（据 TackleShop/FishTraitRuntime.cs:26; TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_ratfish'
  - 'gf_ratfish_fry'
  - 'gf_ratfish_fillet'
  - 'gf_fish_training_tank'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60；受精后带 FISH_FERTILIZED_TAG，可孵化为鱼苗；不是医疗鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-23; Fishing.Fish.profiles.json:936; Fishing.Fish.sprites.json:274-277）'
---
