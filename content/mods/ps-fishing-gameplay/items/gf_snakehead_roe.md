---
item_id: 'gf_snakehead_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会受精，受精卵（FISH_FERTILIZED_TAG）放进养殖设施会孵出黑鱼鱼苗，孵化时按亲本品级掷 25% 降 1 级、50% 持平、25% 升 1 级，并把血统写给鱼苗'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:104-140; TackleShop/FishingQualityRuntime.cs:109-112'
  - type: 'eat'
    text: '未受精的鱼卵是食物，热量 60 千卡；黑鱼不是医疗鱼卵（RoeIsMedical=false），吃下去没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23; Fishing.Fish.profiles.json:51'
  - type: 'limit'
    text: '带 FISH_ROE_TAG，罐装流程拒绝鱼卵：未受精时只能吃，受精后只能拿去孵化'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '养殖系统解锁礼包'
    detail: '在威利处花 650 信用点办理「养殖系统」后，礼包里直接给受精黑鱼卵 2 颗（连同幼蚯蚓 5 条）；背包放不下时礼包保留待领（据 TackleShop/FisheryAccessRuntime.cs:25-29,195-221,393-416; Localization/zh.csv:1541; TackleShop/WillyServiceCatalog.cs:20）'
  - source: '成体黑鱼产卵'
    detail: '养殖设施里的成熟雌鱼会产卵，并把母本等级与血统记录到卵上；黑鱼 BreedChance=24、肉食性，产卵量按原版水产养殖规则（据 TackleShop/NativeFishFarmRuntime.cs:104-126; Fishing.Fish.profiles.json:2-60）'
related:
  - 'gf_snakehead'
  - 'gf_snakehead_fry'
  - 'gf_snakehead_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; Fishing.Fish.sprites.json:1159-1163）'
---
