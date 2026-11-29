---
item_id: 'gf_strong_shiny_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '出海用：双击转进出航装备库，耐久 10；每次成功上鱼后宝箱概率加 30 个百分点，叠在连钓档位的基础概率 5/7/9/12/15 上，不改变上鱼率也不挑鱼种'
    source: '据 Fishing.Items.bait.json:289-313; TackleShop.Logic.Items/BaitRules.cs:11-20; TackleShop/FishingBaitRuntime.cs:54-66,103-128; TackleShop/TidalExpeditionRuntime.cs:1678,4399'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把光鱼与赤尾鱼在该钓点里的权重各加 24（基础 8 乘强效档 3），每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:241-256,278-300; TackleShop/SimpleFishingRuntime.cs:384-392,465-470'
  - type: 'craft'
    text: '加工台合成：闪光鱼饵×1 加导电肌腱×1 即时出 1 个强效闪光鱼饵；高级鱼饵解锁后才会列出，导电肌腱要从光鱼身上切出来'
    source: '据 Fishing.Items.station.json:981-1000; Fishing.Fish.products.json:25-29; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68'
sources:
  - source: '加工台合成'
    detail: '闪光鱼饵加 1 份导电肌腱合成；未解锁高级鱼饵时配方隐藏（据 Fishing.Items.station.json:981-1000; Fishing.Gameplay.metadata.json:2723-2750; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68）'
  - source: '斗鱼比赛奖励'
    detail: '40 天一轮的赛事里，从第 8 天开赛算起的循环第 27 天是 theme_104：冠军给 4 个、亚军给 2 个（据 Fishing.Tournament.daily-events.json:606-624; TackleShop.Logic.Tournament/TournamentDailyCatalog.cs:24-48）'
related:
  - 'gf_shiny_bait'
  - 'gf_durable_shiny_bait'
  - 'gf_electric_eel'
  - 'gf_redtail_fish'
  - 'gf_conductive_tendon'
notes: '价格 143，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久上限 10（基础闪光鱼饵与持久版都是 15/30），宝箱概率 +30 个百分点；拾荒把光鱼与赤尾鱼权重各 +24（据 Fishing.Items.bait.json:289-313; TackleShop/FishingBaitRuntime.cs:241-256）'
---
