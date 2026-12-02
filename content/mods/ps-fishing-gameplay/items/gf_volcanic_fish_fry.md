---
item_id: 'gf_volcanic_fish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按六阶段成长：发育日 0/1/3/7/13/30 分别对应 1/8/110/300/1000/1500 克；该鱼种养殖体重上限 15000 克，老年 46 日'
    source: '据 Fishing.Fish.profiles.json:297-350; TackleShop/NativeFishFarmCore.cs:10-33; TackleShop/NativeFishFarmRuntime.cs:146-165'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗，不能当鱼肉投料'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-96'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里孵化火山鱼受精卵得到鱼苗；孵化时把亲本的品质等级与血统记录到鱼苗上，养殖鱼苗长大后再变回火山鱼（据 TackleShop/NativeFishFarmRuntime.cs:128-165）'
related:
  - 'gf_volcanic_fish'
  - 'gf_volcanic_fish_roe'
  - 'gf_volcanic_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 15000 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.profiles.json:297-350; TackleShop/NativeFishFarmCore.cs:20）'
---
