---
item_id: 'gf_rans_nightmare_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按六阶段成长：发育日 0/1/4/7/13/34 分别对应 1/15/420/1000/2400/3000 克，2400 克起算成体、3000 克转老年；该鱼种养殖体重上限 14000 克'
    source: '据 Fishing.Fish.profiles.json:1182-1231; TackleShop/NativeFishFarmRuntime.cs:27,141-165; TackleShop/NativeFishFarmCore.cs:33'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗与鱼卵，只能继续养大'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里让受精的拉恩的噩梦鱼卵孵化得到鱼苗；孵化按亲本等级掷 25% 升 / 50% 平 / 25% 降的后代品级，并把血统写进鱼苗（据 TackleShop/NativeFishFarmRuntime.cs:126-145; TackleShop/FishingQualityRuntime.cs:109-111）'
related:
  - 'gf_rans_nightmare'
  - 'gf_rans_nightmare_roe'
  - 'gf_rans_nightmare_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×1 格；带 FISH_FRY_TAG；养殖上限 14000 克，成体在 2400 克、老年在 3000 克处换阶段（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:391-392; TackleShop/NativeFishFarmCore.cs:33; Fishing.Fish.profiles.json:1182-1204）'
---
