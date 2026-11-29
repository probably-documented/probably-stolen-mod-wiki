---
item_id: 'gf_large_yellow_croaker_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长，依次过 6、65、180、1150 克的阶段门槛后变成成体大黄鱼；该鱼种养殖体重上限 35000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:120-144; TackleShop/NativeFishFarmCore.cs:17'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗，只能养或留在养殖设施里'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '孵化大黄鱼受精卵'
    detail: '在养殖设施里让受精的大黄鱼卵孵化得到鱼苗；孵化按亲本等级掷 25% 升 / 50% 平 / 25% 降的后代品级，并把血统写进鱼苗（据 TackleShop/NativeFishFarmRuntime.cs:126-140; TackleShop/FishingQualityRuntime.cs:109-111）'
related:
  - 'gf_large_yellow_croaker'
  - 'gf_large_yellow_croaker_roe'
  - 'gf_yellow_croaker_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×1 格；带 FISH_FRY_TAG；养殖上限 35000 克，成体在 1150 克、老年在 2000 克处换阶段（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:350-351; TackleShop/NativeFishFarmCore.cs:17; Fishing.Fish.profiles.json:129-144）'
---
