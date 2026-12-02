---
item_id: 'gf_blue_crystal_fish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长，体重达到阶段门槛后变成成体蓝晶鱼；该鱼种养殖上限 10000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; TackleShop/NativeFishFarmCore.cs:26-31'
  - type: 'limit'
    text: '价格 0，卖不出钱；也不能直接罐装或腌制（罐装流程会拒绝带 FISH_FRY_TAG 的鱼苗与鱼卵）'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里孵化蓝晶鱼受精卵得到鱼苗；孵化时会把亲本等级与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:128-160）'
related:
  - 'gf_blue_crystal_fish'
  - 'gf_blue_crystal_fish_roe'
  - 'gf_blue_crystal_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×2 格；带 FISH_FRY_TAG；养殖体重上限 10000 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; TackleShop/NativeFishFarmCore.cs:26）'
---
