---
item_id: 'gf_niorun_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按尼奥伦的阶段表成长：0/1/4/8/15/40 天对应 1/9/240/700/1800/2400 克，长成后变成成体尼奥伦；养殖体重上限 10000 克'
    source: '据 Fishing.Fish.profiles.json:1418-1443; TackleShop/NativeFishFarmRuntime.cs:141-165; TackleShop/NativeFishFarmCore.cs:37'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗和鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里孵化尼奥伦受精卵得到鱼苗；孵化时把母本品质与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:128-145; TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14）'
related:
  - 'gf_niorun'
  - 'gf_niorun_roe'
  - 'gf_niorun_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×2 格；带 FISH_FRY_TAG；养殖体重上限 10000 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; TackleShop/NativeFishFarmCore.cs:37）'
---
