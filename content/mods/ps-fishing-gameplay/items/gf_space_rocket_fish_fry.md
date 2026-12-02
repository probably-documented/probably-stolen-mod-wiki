---
item_id: 'gf_space_rocket_fish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施后，体重过 8、180、480、1200 克依次换阶段，第 10 发育日到 1200 克长成成体太空火箭鱼；老成体 1600 克，养殖体重上限 28000 克'
    source: '据 TackleShop/NativeFishFarmRuntime.cs:141-165; Fishing.Fish.profiles.json:1359-1417; TackleShop/NativeFishFarmCore.cs:36'
  - type: 'process'
    text: '养大后的整鱼能进风干架晒 2 天（保留 70% 重量、干重 70 信用点/公斤），能进罐装与腌制的油浸适性评分，也能整条丢进鱼杂粉碎机磨成兴奋粉'
    source: '据 TackleShop.assets.fish_processing.json:145-151; TackleShop/NativeFishDryingRuntime.cs:48; TackleShop/FishCanRecipeRules.cs:56-58; Fishing.Items.powder.json:28'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装与腌制的入料检查会直接拒绝鱼苗，只能养或留在养殖设施里'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:14-18; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-91'
sources:
  - source: '孵化太空火箭鱼受精卵'
    detail: '养殖设施里的受精太空火箭鱼卵孵出鱼苗，孵化时按亲本品级掷 25% 降 1 级、50% 持平、25% 升 1 级，并把血统写进鱼苗（据 TackleShop/NativeFishFarmRuntime.cs:126-140; TackleShop/FishingQualityRuntime.cs:109-112）'
related:
  - 'gf_space_rocket_fish'
  - 'gf_space_rocket_fish_roe'
  - 'gf_space_rocket_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 28000 克，成体在 1200 克、老年在 1600 克处换阶段（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.sprites.json:434-438; TackleShop/NativeFishFarmCore.cs:36; Fishing.Fish.profiles.json:1368-1374）'
---
