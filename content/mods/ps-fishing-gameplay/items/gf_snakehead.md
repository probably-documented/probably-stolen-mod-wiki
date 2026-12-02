---
item_id: 'gf_snakehead'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：100 信用点/公斤；体重 800–4000 克，单条约 80–400 信用点，品质倍率 1.0/1.1/1.25/1.5/2.0 与养殖加成还会再乘一次'
    source: '据 Fishing.Fish.fish.json:1038-1078; TackleShop.Mod.Items.Fish/FishPrices.cs:83-110; TackleShop/FishingQualityRuntime.cs:31'
  - type: 'process'
    text: '整鱼能进罐装与腌制，鱼种在评分里归为辣味适性；风干架的配方表里没有黑鱼，晒不干；整鱼丢进鱼杂粉碎机会磨成修复粉（gf_powder_blossom）'
    source: '据 TackleShop/FishCanRecipeRules.cs:45-55; TackleShop.assets.fish_processing.json:24-204; Fishing.Items.powder.json:44'
  - type: 'limit'
    text: '四件渔具的鱼池、林冠鱼点与随身拾荒池里都没有黑鱼，钓不上来；唯一来路是养殖系统发的受精黑鱼卵，养大才成型'
    source: '据 Fishing.Gameplay.metadata.json:106-190,250-360,422-540,597-715; TackleShop/TidalExpeditionRuntime.cs:4415; TackleShop/SimpleFishingRuntime.cs:15-40'
  - type: 'use'
    text: '可放进循环水养殖设施暂养与繁殖：成年门槛 2400 克（第 13 发育日）、老成体 4000 克，养殖体重上限 40000 克；成熟雌鱼产卵，与成熟雄鱼同缸可受精'
    source: '据 Fishing.Fish.profiles.json:2-60; TackleShop/NativeFishFarmRuntime.cs:104-165; TackleShop/NativeFishFarmCore.cs:15; Fishing.Fish.sprites.json:1135-1145'
sources:
  - source: '养殖系统解锁礼包'
    detail: '在威利处花 650 信用点办理「养殖系统」（要求原版水产养殖 II），礼包里就有受精黑鱼卵 2 颗；背包放不下时礼包保留待领，回头还能补领（据 TackleShop/FisheryAccessRuntime.cs:25-29,195-221,393-416; TackleShop/WillyServiceCatalog.cs:20; Localization/zh.csv:1541）'
  - source: '循环水养殖'
    detail: '受精黑鱼卵孵成鱼苗后依次过 8、120、650、2400、4000 克的阶段门槛长成成体；鱼种可入缸、非机械鱼，养殖上限 40000 克（据 Fishing.Fish.profiles.json:2-60; TackleShop/NativeFishFarmRuntime.cs:104-165; TackleShop/NativeFishFarmCore.cs:15）'
related:
  - 'gf_snakehead_fillet'
  - 'gf_snakehead_roe'
  - 'gf_snakehead_fry'
  - 'gf_fishery_ecosystem'
notes: '价格按重量 100/公斤，体重 800–4000 克；鱼种定义占 6×2 格，数据里的占格与图标取自幼鱼贴图 3×1；斗鱼赛定位攻击型，基础四维体力 71、爆发 72、灵敏 31、韧性 61（据 Fishing.Fish.fish.json:1038-1078; Fishing.Fish.sprites.json:1195-1197; TackleShop.Logic.Items.Fish/FishDuelProfiles.cs:35）'
---
