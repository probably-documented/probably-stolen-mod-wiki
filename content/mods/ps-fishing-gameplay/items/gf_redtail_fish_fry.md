---
item_id: 'gf_redtail_fish_fry'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'process'
    text: '放进循环水养殖设施按六阶段长成赤尾鱼：发育日 0/1/2/6/12/30 对应 1/10/220/600/2000/3000 克，该鱼种养殖上限 34000 克；肉食性，饥饿 1800、维护 2.6'
    source: '据 Fishing.Fish.profiles.json:828-886; TackleShop/NativeFishFarmCore.cs:27; TackleShop/NativeFishFarmRuntime.cs:145-160'
  - type: 'limit'
    text: '价格 0，卖不出钱；带 FISH_FRY_TAG，罐装流程会直接拒绝鱼苗与鱼卵，要留在养殖设施或暂养缸里继续养'
    source: '据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:14-23; TackleShop.Mod.Items.Canning/CanInputReader.cs:84-89'
sources:
  - source: '孵化赤尾鱼受精卵'
    detail: '受精卵在养殖设施里孵出鱼苗；孵化时按母本等级掷 25% 降一级、50% 保持、25% 升一级，并把血统记录带到鱼苗上（据 TackleShop/NativeFishFarmRuntime.cs:126-143; TackleShop/FishingQualityRuntime.cs:109-111）'
related:
  - 'gf_redtail_fish'
  - 'gf_redtail_fish_roe'
  - 'gf_redtail_fish_fillet'
  - 'gf_fishery_ecosystem'
notes: '价格 0，占 1×1 格；带 FISH_FRY_TAG；繁殖率 20、繁殖饥饿阈值 0.65、老年 46 日（据 TackleShop.Mod.Items.Fish/FishYoungSetup.cs:8-33; Fishing.Fish.profiles.json:828-886; TackleShop/NativeFishFarmCore.cs:27）'
---
