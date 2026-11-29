---
item_id: 'gf_great_white_shark_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'limit'
    text: '正常玩法拿不到：大白鲨 BreedChance=0，终端档案标「不可繁殖」，养殖上限表里也没有它，鱼苗既不会从受精卵孵出，也不参与本 mod 的成长与加价结算'
    source: '据 Fishing.Fish.profiles.json:474-530; TackleShop/TerminalLayoutView.cs:429; TackleShop/NativeFishFarmCore.cs:13-35; TackleShop/NativeFishFarmRuntime.cs:209-215'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程直接拒绝鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-86'
sources:
  - source: '仅数据定义（没有可达的获得途径）'
    detail: '鱼苗本来由受精卵孵化；大白鲨不繁殖、产不出卵，养殖上限表里也没有它，所以正常流程既得不到鱼苗，也养不成成体（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-26; TackleShop/NativeFishFarmRuntime.cs:126-160; Fishing.Fish.profiles.json:518,523-524）'
related:
  - 'gf_great_white_shark'
  - 'gf_great_white_shark_roe'
  - 'gf_harpoon'
notes: '价格 0，占 3×1 格；带 FISH_FRY_TAG；图标与大白鲨成体共用同一张鱼苗贴图（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:1128-1132）'
---
