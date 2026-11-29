---
item_id: 'gf_purifier_fish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按 0 / 1 / 3 / 7 / 14 / 28 天的阶段成长，体重依次为 1 / 7 / 90 / 220 / 800 / 1200 克，最终变成净水鱼成体；该鱼种养殖上限 10000 克'
    source: '据 Fishing.Fish.profiles.json:238-270; TackleShop/NativeFishFarmRuntime.cs:141-165; TackleShop/NativeFishFarmCore.cs:19'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，不能罐装或腌制，只能留在养殖设施里养大'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Fish/NativeFryAttachment.cs:7-10; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里孵化净水鱼受精卵得到鱼苗；孵化时把亲本等级与血统记录到鱼苗上，出苗质量按母本等级加一次随机判定（据 TackleShop/NativeFishFarmRuntime.cs:125-160）'
related:
  - 'gf_purifier_fish'
  - 'gf_purifier_fish_roe'
  - 'gf_purifier_fish_meat'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖体重上限 10000 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; TackleShop/NativeFishFarmCore.cs:19）'
---
