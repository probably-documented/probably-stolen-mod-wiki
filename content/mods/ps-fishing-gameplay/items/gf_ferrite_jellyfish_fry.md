---
item_id: 'gf_ferrite_jellyfish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按原版养殖周期成长：年龄节点 0/1/3/7/11/32 天，体重 1/10/150/350/800/1000 克，长到成体后成为铁氧体水母；该鱼种养殖体重上限 10000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:946-976; TackleShop/NativeFishFarmCore.cs:29'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里孵化铁氧体水母受精卵得到鱼苗；孵化时会把亲本等级与血统记录到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:128-160）'
related:
  - 'gf_ferrite_jellyfish'
  - 'gf_ferrite_jellyfish_roe'
  - 'gf_ferrite_jellyfish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×2 格，带 FISH_FRY_TAG；养殖体重上限 10000 克；成长阶段见鱼种档案的 Ages/Grams（据 Fishing.Fish.sprites.json:1116-1119; TackleShop/NativeFishFarmCore.cs:29; Fishing.Fish.profiles.json:946-976）'
---
