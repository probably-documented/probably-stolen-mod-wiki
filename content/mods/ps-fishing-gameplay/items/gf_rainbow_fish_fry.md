---
item_id: 'gf_rainbow_fish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按六阶段成长：发育日 0/1/4/7/11/30 分别对应 1/4/55/170/600/900 克，600 克起算成体、900 克转老年；该鱼种养殖体重上限 10000 克'
    source: '据 Fishing.Fish.profiles.json:651-700; TackleShop/NativeFishFarmRuntime.cs:27,141-165; TackleShop/NativeFishFarmCore.cs:24'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗与鱼卵，只能养或留在养殖设施里'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里让受精的彩虹鱼卵孵化得到鱼苗；孵化按亲本等级掷 25% 升 / 50% 平 / 25% 降的后代品级，并把血统写进鱼苗（据 TackleShop/NativeFishFarmRuntime.cs:126-145; TackleShop/FishingQualityRuntime.cs:109-111）'
related:
  - 'gf_rainbow_fish'
  - 'gf_rainbow_fish_roe'
  - 'gf_rainbow_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 10000 克，成体在 600 克、老年在 900 克处换阶段（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:384-385; TackleShop/NativeFishFarmCore.cs:24; Fishing.Fish.profiles.json:651-660）'
---
