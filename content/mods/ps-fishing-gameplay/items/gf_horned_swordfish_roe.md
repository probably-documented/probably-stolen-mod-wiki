---
item_id: 'gf_horned_swordfish_roe'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '和成熟雄鱼同缸会进入受精状态；受精卵放进养殖设施可孵出独角剑鱼鱼苗，孵化时按母本等级 25% 升 / 50% 平 / 25% 降结算，并把血统记到鱼苗上'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop/NativeFishFarmRuntime.cs:105-160; TackleShop/FishingQualityRuntime.cs:109-111'
  - type: 'eat'
    text: '未受精的独角剑鱼卵是食物，热量 60 千卡；独角剑鱼不是医疗鱼卵（roeIsMedical=false），没有治疗效果'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11-23'
  - type: 'sell'
    text: '单枚基础价 30 信用点，可以当普通食材卖掉'
    source: '据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:11'
sources:
  - source: '养殖池里成体独角剑鱼产卵'
    detail: '成体独角剑鱼在养殖设施里满足成年雌雄、饱食与水质后隔夜产卵；该鱼种 BreedChance=20，成体 4–15 公斤、老年 64 日（据 Fishing.Fish.profiles.json:592-640; TackleShop/NativeFishFarmRuntime.cs:105-140）'
related:
  - 'gf_horned_swordfish'
  - 'gf_horned_swordfish_fry'
  - 'gf_swordfish_rostrum'
  - 'gf_purple_fillet'
notes: '价格 30，占 1×1 格，类型 FOOD；热量 60，非医疗鱼卵；受精后带 FISH_FERTILIZED_TAG，可孵化成鱼苗；罐装流程拒收鱼卵（据 TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-86; Fishing.Fish.sprites.json:226-230）'
---
