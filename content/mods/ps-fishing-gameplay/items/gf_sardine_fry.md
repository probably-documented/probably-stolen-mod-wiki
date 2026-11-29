---
item_id: 'gf_sardine_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '在循环水养殖设施里按六阶段养大：0/1/2/3/4/16 日对应 1/2/10/28/125/150 克，养殖上限 10000 克；草食性、饥饿 250、维护 1，16 日就长成成体，老年 26 日'
    source: '据 Fishing.Fish.profiles.json:179-237; TackleShop/NativeFishFarmCore.cs:18; TackleShop/NativeFishFarmRuntime.cs:145-160'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程拒收鱼苗与鱼卵，只能继续养殖或暂养在缸里'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:14-23; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化沙丁鱼受精卵'
    detail: '受精卵在养殖设施里孵出鱼苗；沙丁鱼繁殖率 44，在常见鱼里偏高，孵化时按母本等级 25% 降一级、50% 保持、25% 升一级（据 TackleShop/NativeFishFarmRuntime.cs:126-143; Fishing.Fish.profiles.json:179-237; TackleShop/FishingQualityRuntime.cs:109-111）'
related:
  - 'gf_sardine'
  - 'gf_sardine_roe'
  - 'gf_sardine_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；养殖上限 10000 克、繁殖率 44、老年 26 日（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.profiles.json:179-237; TackleShop/NativeFishFarmCore.cs:18）'
---
