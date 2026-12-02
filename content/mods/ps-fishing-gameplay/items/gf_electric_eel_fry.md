---
item_id: 'gf_electric_eel_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长，依次经过 12、320、900、2750 克的阶段门槛后变成成体光鱼；该鱼种养殖上限 10000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:356-368; TackleShop/NativeFishFarmCore.cs:21'
  - type: 'limit'
    text: '价格 0，卖不出钱；鱼苗带 FISH_FRY_TAG，罐装流程会直接拒绝'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108'
sources:
  - source: '孵化光鱼受精卵'
    detail: '在养殖设施里让受精的光鱼卵孵化得到鱼苗，孵化时会把亲本等级与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:104-160）'
related:
  - 'gf_electric_eel'
  - 'gf_electric_eel_roe'
  - 'gf_electric_eel_fillet'
  - 'gf_conductive_tendon'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 10000 克，成体在体重 4000 克处封顶（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; TackleShop/NativeFishFarmCore.cs:21; Fishing.Fish.fish.json:219-220）'
---
