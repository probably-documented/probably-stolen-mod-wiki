---
item_id: 'gf_durable_glass_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台合成：琉璃鱼饵×1 加玻璃碎片×3，配好即出；配方要先完成威利的改良鱼饵委托（交出四种基础鱼饵，次日拿到改良方法）才会在加工台出现'
    source: '据 Fishing.Gameplay.metadata.json:2630-2661; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68; TackleShop/StoryRuntime.cs:1846-1866'
  - type: 'use'
    text: '出海用：双击把实体转进出航装备库，记录剩余耐久（基础上限 30）；巨型鱼影成功率提高 25 个百分点，普通鱼点与血色鱼影不加'
    source: '据 TackleShop/FishingBaitRuntime.cs:103-128,146-166; TackleShop.Logic.Items/BaitRules.cs:37-42'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把彩虹鱼、玻璃鱼在该钓点里的权重各加 6，每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:236-261,278-290,292-319; TackleShop/SimpleFishingRuntime.cs:17,384-386,469'
sources:
  - source: '加工台合成'
    detail: '琉璃鱼饵×1 加玻璃碎片×3 即时合成；配方在改良鱼饵委托完成后解锁（据 Fishing.Gameplay.metadata.json:2630-2661; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68）'
  - source: '斗鱼比赛奖励'
    detail: '40 天一轮的赛事里，循环第 5 天的 theme_101 冠军给 2 个、亚军给 1 个（据 Fishing.Tournament.daily-events.json:98-121）'
related:
  - 'gf_glass_bait'
  - 'gf_durable_shiny_bait'
  - 'gf_durable_rat_dung_bait'
  - 'gf_processing_station'
notes: '价格 105，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久 30，基础琉璃鱼饵为 15；效果只落在巨型鱼影上（据 Fishing.Items.bait.json:208-233; TackleShop.Logic.Items/BaitRules.cs:37-42）'
---
