---
item_id: 'gf_goldfish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按六阶段成长：发育日 0/1/2/4/8/22 分别对应 1/3/30/90/300/450 克，吃料长出的新增体重才进加价账本；该鱼种养殖体重上限 18000 克'
    source: '据 Fishing.Fish.profiles.json:1123-1161; TackleShop/NativeFishFarmCore.cs:10-33'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里让成体金鱼繁殖并孵化受精卵，得到鱼苗；金鱼 BreedChance=28，是三种鱼里最高的繁殖率（据 TackleShop/NativeFishFarmRuntime.cs:104-160; Fishing.Fish.profiles.json:1123-1161）'
related:
  - 'gf_goldfish'
  - 'gf_goldfish_roe'
  - 'gf_goldfish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 18000 克、老年 36 日（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.profiles.json:1123-1161）'
---
