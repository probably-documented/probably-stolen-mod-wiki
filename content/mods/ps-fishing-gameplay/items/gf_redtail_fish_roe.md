---
item_id: 'gf_redtail_fish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和同缸成熟雄鱼配对后受精；受精卵放进养殖设施孵成赤尾鱼鱼苗，孵化时的等级浮动是 25% 降一级、50% 不变、25% 升一级'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:126-143; TackleShop/FishingQualityRuntime.cs:109-111'
  - type: 'eat'
    text: '未受精的赤尾鱼卵是普通食物，热量 60 千卡；roeIsMedical=false，没有医疗鱼卵那种稳定伤口的效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23,38-45'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可以当普通食材卖给威利'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '养殖池成体赤尾鱼产卵'
    detail: '成熟雌鱼在养殖设施里产卵时，会把母本等级与血统写到卵上；赤尾鱼繁殖率 20、繁殖饥饿阈值 0.65，达到条件才会隔夜产卵（据 TackleShop/NativeFishFarmRuntime.cs:105-124; Fishing.Fish.profiles.json:828-886）'
related:
  - 'gf_redtail_fish'
  - 'gf_redtail_fish_fry'
  - 'gf_redtail_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵成鱼苗，罐装流程拒收鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-23; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89）'
---
