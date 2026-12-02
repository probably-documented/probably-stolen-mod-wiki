---
item_id: 'gf_golden_fish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按六阶段成长：发育日 0/2/4/8/18/48 分别对应 1/5/60/180/650/1000 克，吃料长出的新增体重才进加价账本；该鱼种养殖体重上限 10000 克'
    source: '据 Fishing.Fish.profiles.json:710-748; TackleShop/NativeFishFarmCore.cs:10-33'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里孵化黄金鱼受精卵得到鱼苗；孵化时把亲本的等级与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:128-160）'
related:
  - 'gf_golden_fish'
  - 'gf_golden_fish_roe'
  - 'gf_golden_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×1 格；带 FISH_FRY_TAG；养殖上限 10000 克、老年 68 日（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.profiles.json:710-748）'
---
