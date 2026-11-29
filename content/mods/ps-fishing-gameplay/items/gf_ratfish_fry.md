---
item_id: 'gf_ratfish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长：1→4→40→120→500→800 克分别对应 0/1/2/5/7/22 天，500 克起进入成体阶段；该鱼种养殖上限 24000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:887-903; TackleShop/NativeFishFarmCore.cs:28'
  - type: 'limit'
    text: '价格 0，卖不出钱；鱼苗带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108'
sources:
  - source: '孵化鼠鱼受精卵'
    detail: '在养殖设施里让受精的鼠鱼卵孵化得到鱼苗，孵化时把亲本等级与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:128-160; TackleShop.Mod.Items.Fish/NativeRoeAttachment.cs:8-14）'
related:
  - 'gf_ratfish'
  - 'gf_ratfish_roe'
  - 'gf_ratfish_fillet'
  - 'gf_fish_training_tank'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 24000 克，成体门槛 500 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; TackleShop/NativeFishFarmCore.cs:28; Fishing.Fish.profiles.json:887-903）'
---
