---
item_id: 'gf_small_yellow_croaker_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后按发育日成长：3 克、12 克、30 克、125 克依次换阶段，第 4 发育日到 125 克长成成体小黄鱼；该鱼种养殖体重上限 20000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:61-119; TackleShop/NativeFishFarmCore.cs:16; Localization/zh.csv:1541'
  - type: 'process'
    text: '养大的成体小黄鱼能上风干架：1 天、保留 80% 重量，干重按 45 信用点/公斤计价；整鱼也能丢进鱼杂粉碎机磨成修复粉（gf_powder_blossom）'
    source: '据 TackleShop.assets.fish_processing.json:89-96; TackleShop/NativeFishDryingRuntime.cs:41; Fishing.Items.powder.json:42'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装与腌制的入料检查会直接拒绝鱼苗，只能留在养殖设施里继续养'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:14-18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '孵化小黄鱼受精卵'
    detail: '养殖设施里的受精小黄鱼卵会孵出鱼苗，孵化时按亲本品级掷 25% 降 1 级、50% 持平、25% 升 1 级，并把血统写进鱼苗（据 TackleShop/NativeFishFarmRuntime.cs:126-140; TackleShop/FishingQualityRuntime.cs:109-112）'
related:
  - 'gf_small_yellow_croaker'
  - 'gf_small_yellow_croaker_roe'
  - 'gf_small_yellow_croaker_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；小黄鱼保留六阶段、4 发育日成年，养殖上限 20000 克（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:423-427; TackleShop/NativeFishFarmCore.cs:16）'
---
