---
item_id: 'gf_muspels_son_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长：依次跨过 12、260、720、1800 克四道门槛后变成成体穆斯贝尔之子，2400 克为老年封顶；该鱼种养殖上限 16000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:1300-1340; TackleShop/NativeFishFarmCore.cs:35'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，封罐流程会直接拒绝鱼苗'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-108; TackleShop/FishCanWholeFishRuntime.cs:15-19'
  - type: 'use'
    text: '可放进冰柜暂停生理周期，鱼苗也在冷藏兼容范围内，需要时再取出继续养'
    source: '据 TackleShop/FreezerFishStasisRuntime.cs:24-51,74-78'
sources:
  - source: '孵化受精的穆斯贝尔之子鱼卵'
    detail: '在养殖设施里让受精鱼卵孵化得到鱼苗，孵化时会把亲本品级与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:104-160）'
related:
  - 'gf_muspels_son'
  - 'gf_muspels_son_roe'
  - 'gf_muspels_son_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×2 格；带 FISH_FRY_TAG；成长门槛 12/260/720/1800 克，成体 1800 克、老年 2400 克，养殖上限 16000 克；成长阶段不足 4，不能报名斗鱼赛（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.profiles.json:1300-1340; TackleShop/FishDuelEntrants.cs:19-28）'
---
