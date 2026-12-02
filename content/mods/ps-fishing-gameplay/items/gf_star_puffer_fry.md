---
item_id: 'gf_star_puffer_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长，体重按 1/6/85/240/600/800 克的阶段门槛推进，达到成体门槛后变成星星豚；该鱼种养殖体重上限 32000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:1064-1103; TackleShop/NativeFishFarmCore.cs:31'
  - type: 'limit'
    text: '价格 0，卖不出钱；也不能直接罐装或腌制——罐装流程会拒绝带 FISH_FRY_TAG 的鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里孵化星星豚受精卵得到鱼苗；孵化时会把母本的品质等级与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:128-165）'
related:
  - 'gf_star_puffer'
  - 'gf_star_puffer_roe'
  - 'gf_star_puffer_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 32000 克，老年 42 日（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; TackleShop/NativeFishFarmCore.cs:31; Fishing.Fish.profiles.json:1064-1103）'
---
