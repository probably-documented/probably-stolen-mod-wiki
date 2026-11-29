---
item_id: 'gf_purifier_fish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精；受精卵放进养殖设施会孵出净水鱼鱼苗，孵化时按亲本等级掷 25% 升 / 50% 平 / 25% 降的后代品级，并把血统记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:105-145; TackleShop/FishingQualityRuntime.cs:109-111'
  - type: 'eat'
    text: '未受精的净水鱼卵是食物，热量 60 千卡；净水鱼不是医疗鱼卵（RoeIsMedical=false），不能用来稳定伤势'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:10-14; Fishing.Fish.profiles.json:287'
  - type: 'limit'
    text: '带 FISH_ROE_TAG，罐装流程会直接拒绝鱼卵，只能留着孵化或按 30 卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '成体净水鱼产卵'
    detail: '养殖设施里的成熟雌鱼会产卵，产卵时记录母本等级与血统；净水鱼卵是 60 千卡的可食用鱼卵，不是医疗鱼卵，售价固定 30（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-126）'
related:
  - 'gf_purifier_fish'
  - 'gf_purifier_fish_fry'
  - 'gf_purifier_fish_meat'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗；BreedChance=20，RoeIsMedical=false（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.profiles.json:282,287; Fishing.Fish.sprites.json:256-257）'
---
