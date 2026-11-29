---
item_id: 'gf_space_rocket_fish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '未受精的鱼卵和成熟雄鱼同缸会受精；受精卵放进循环水养殖设施会孵出太空火箭鱼鱼苗，孵化时把母本的品质等级与血统一起记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:103-165'
  - type: 'eat'
    text: '未受精的鱼卵是食物，热量 60 千卡；太空火箭鱼不是医疗鱼卵（RoeIsMedical=false），不能像医疗鱼卵那样在伤口未稳定时激活使用'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23; Fishing.Fish.profiles.json:1359-1398'
sources:
  - source: '养殖设施里的成体产卵'
    detail: '成熟雌鱼在养殖设施里产卵，鱼卵沿用物种的 roeIdentifier 与初始贴图；太空火箭鱼卵定价 30、热量 60 千卡，受精后带 FISH_FERTILIZED_TAG 可孵化（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:103-126）'
related:
  - 'gf_space_rocket_fish'
  - 'gf_space_rocket_fish_fry'
  - 'gf_space_rocket_fish_fillet'
  - 'gf_star_puffer_roe'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60；不是医疗鱼卵；受精后能孵成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.sprites.json:298-299）'
---
