---
item_id: 'gf_durable_shiny_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台合成：闪光鱼饵×1 加普通电子元件×1，配好即出；配方要先完成威利的改良鱼饵委托（交出四种基础鱼饵，次日拿到改良方法）才会在加工台出现'
    source: '据 Fishing.Gameplay.metadata.json:2698-2729; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68; TackleShop/StoryRuntime.cs:1846-1866'
  - type: 'use'
    text: '出海用：双击把实体转进出航装备库，记录剩余耐久（基础上限 30）；成功钓鱼后的宝箱概率提高 15 个百分点，基础概率按连钓从 5% 涨到 15%'
    source: '据 TackleShop/FishingBaitRuntime.cs:103-128,146-166; TackleShop.Logic.Items/BaitRules.cs:14-21; TackleShop/TidalExpeditionRuntime.cs:4399'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把光鱼、赤尾鱼在该钓点里的权重各加 8，每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:236-261,278-290,292-319; TackleShop/SimpleFishingRuntime.cs:17,384-386,469'
sources:
  - source: '加工台合成'
    detail: '闪光鱼饵×1 加普通电子元件×1 即时合成；配方在改良鱼饵委托完成后解锁（据 Fishing.Gameplay.metadata.json:2698-2729; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68）'
  - source: '斗鱼比赛奖励'
    detail: '40 天一轮的赛事里，循环第 35 天的 theme_074 冠军给 2 个、亚军给 1 个（据 Fishing.Tournament.daily-events.json:792-814）'
related:
  - 'gf_shiny_bait'
  - 'gf_durable_glass_bait'
  - 'gf_durable_fish_mince_bait'
  - 'gf_processing_station'
notes: '价格 168，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久 30，基础闪光鱼饵为 15；宝箱加成按成功上鱼结算，与鱼种和钓点无关（据 Fishing.Items.bait.json:262-287; TackleShop.Logic.Items/BaitRules.cs:14-21）'
---
