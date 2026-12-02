---
item_id: 'gf_goldfish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会进入受精状态；受精卵放进养殖设施可孵出金鱼鱼苗，孵化时按母本等级结算：25% 升一级、50% 保持、25% 降一级'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:105-140; TackleShop/FishingQualityRuntime.cs:109-111'
  - type: 'eat'
    text: '未受精的金鱼卵是普通食物，热量 60 千卡；金鱼不是医疗鱼卵（roeIsMedical=false），吃下去没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可以当普通食材卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '养殖池里成体金鱼产卵'
    detail: '成体金鱼在养殖设施里满足成年雌雄、饱食与水质后隔夜产卵，产卵时记录母本等级与血统；金鱼 BreedChance=28，与太空火箭鱼同为林冠鱼里最高的一档（据 Fishing.Fish.profiles.json:1123-1177; TackleShop/NativeFishFarmRuntime.cs:105-140）'
related:
  - 'gf_goldfish'
  - 'gf_goldfish_fry'
  - 'gf_goldfish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗；罐装流程拒收鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-86; Fishing.Fish.sprites.json:220-224）'
---
