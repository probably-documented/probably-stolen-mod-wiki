---
item_id: 'gf_snakehead_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后，体重过 8、120、650、2400 克依次换阶段，第 13 发育日到 2400 克长成成体黑鱼；老成体在 4000 克，该鱼种养殖体重上限 40000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:2-60; TackleShop/NativeFishFarmCore.cs:15'
  - type: 'process'
    text: '养大的黑鱼能进罐装与腌制（辣味适性），也能整条丢进鱼杂粉碎机磨成修复粉；风干架没有黑鱼配方，晒不了'
    source: '据 TackleShop/FishCanRecipeRules.cs:45-55; Fishing.Items.powder.json:44; TackleShop.assets.fish_processing.json:24-204'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装与腌制的入料检查会直接拒绝鱼苗，只能养或留在养殖设施里'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:14-18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '孵化黑鱼受精卵'
    detail: '养殖设施里的受精黑鱼卵孵出鱼苗，孵化时按亲本品级掷 25% 降 1 级、50% 持平、25% 升 1 级，并把血统写进鱼苗；鱼卵本身来自养殖，或来自养殖系统解锁礼包里的 2 颗受精卵（据 TackleShop/NativeFishFarmRuntime.cs:126-140; TackleShop/FishingQualityRuntime.cs:109-112; TackleShop/FisheryAccessRuntime.cs:195-221）'
related:
  - 'gf_snakehead'
  - 'gf_snakehead_roe'
  - 'gf_snakehead_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 2×2 格；带 FISH_FRY_TAG；黑鱼养殖上限 40000 克，成体在 2400 克、老年在 4000 克处换阶段（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:1153-1157; TackleShop/NativeFishFarmCore.cs:15; Fishing.Fish.profiles.json:11-18）'
---
