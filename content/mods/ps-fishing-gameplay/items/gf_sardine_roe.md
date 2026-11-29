---
item_id: 'gf_sardine_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和同缸成熟雄鱼配对后受精，受精卵进养殖设施孵出沙丁鱼鱼苗；繁殖率 44 在常见鱼里偏高，比较容易凑齐一缸卵'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:126-143; Fishing.Fish.profiles.json:179-237'
  - type: 'eat'
    text: '未受精的沙丁鱼卵是 60 千卡食物；roeIsMedical=false，没有医疗效果，主要价值还是拿去孵化'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23,38-45'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可以当普通食材整批卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '养殖池成体沙丁鱼产卵'
    detail: '沙丁鱼繁殖率 44、繁殖饥饿阈值 0.5，成熟雌鱼在养殖设施里产卵时会把母本等级与血统写到卵上（据 TackleShop/NativeFishFarmRuntime.cs:105-124; Fishing.Fish.profiles.json:179-237）'
related:
  - 'gf_sardine'
  - 'gf_sardine_fry'
  - 'gf_sardine_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-23）'
---
