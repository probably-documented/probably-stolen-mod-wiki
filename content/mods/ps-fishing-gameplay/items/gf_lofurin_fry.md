---
item_id: 'gf_lofurin_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长，依次过 7、150、460、1200 克的阶段门槛后变成成体落芙鳞；该鱼种养殖体重上限 10000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:1241-1265; TackleShop/NativeFishFarmCore.cs:34'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗，只能养或留在养殖设施里'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '孵化落芙鳞受精卵'
    detail: '在养殖设施里让受精的落芙鳞卵孵化得到鱼苗；孵化按亲本等级掷 25% 升 / 50% 平 / 25% 降的后代品级，并把血统写进鱼苗（据 TackleShop/NativeFishFarmRuntime.cs:126-140; TackleShop/FishingQualityRuntime.cs:109-111）'
related:
  - 'gf_lofurin'
  - 'gf_lofurin_roe'
  - 'gf_lofurin_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×2 格；带 FISH_FRY_TAG；养殖上限 10000 克，成体在 1200 克、老年在 1600 克处换阶段（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:357-358; TackleShop/NativeFishFarmCore.cs:34; Fishing.Fish.profiles.json:1250-1265）'
---
