---
item_id: 'gf_horned_swordfish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进养殖设施按六阶段成长：发育日 0/1/4/8/15/40 分别对应 1/20/800/2300/9500/15000 克；吃料长出的新增体重才进加价账本，该鱼种养殖配置的上限是 10000 克'
    source: '据 Fishing.Fish.profiles.json:592-640; TackleShop/NativeFishFarmCore.cs:10-35,60-105'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程直接拒绝鱼苗与鱼卵'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-86'
sources:
  - source: '孵化受精卵'
    detail: '在养殖设施里让成体独角剑鱼繁殖并孵化受精卵，得到鱼苗；孵化时按母本等级 25% 升 / 50% 平 / 25% 降结算，并把血统记到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:126-160; TackleShop/FishingQualityRuntime.cs:109-111）'
related:
  - 'gf_horned_swordfish'
  - 'gf_horned_swordfish_roe'
  - 'gf_purple_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 6×1 格；带 FISH_FRY_TAG；图标与成体共用同一张鱼苗贴图；养殖上限 10000 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:343-347; TackleShop/NativeFishFarmCore.cs:23）'
---
