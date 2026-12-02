---
item_id: 'gf_durable_rat_dung_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台合成：鼠屎球×1 加小份粪便×5，配好即出，不用等天数；这条配方要先完成威利的改良鱼饵委托（交出四种基础鱼饵，次日拿到改良方法）才会出现'
    source: '据 Fishing.Gameplay.metadata.json:2494-2525; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68; TackleShop/StoryRuntime.cs:1846-1866'
  - type: 'use'
    text: '出海用：双击把实体转进出航装备库，记录剩余耐久（基础上限 30）；每次抛竿消耗 1 点，温泉排口再多 1 点；只对血色鱼影生效，成功率提高 25 个百分点'
    source: '据 TackleShop/FishingBaitRuntime.cs:103-128,146-166; TackleShop/FishingCastController.cs:87; TackleShop/TidalExpeditionRuntime.cs:4387; TackleShop.Logic.Items/BaitRules.cs:43-48'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把大黄鱼、鼠鱼在该钓点里的权重各加 16，每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:236-261,278-290,292-319; TackleShop/SimpleFishingRuntime.cs:17,384-386,469'
sources:
  - source: '加工台合成'
    detail: '鼠屎球×1 加小份粪便×5 即时合成；配方属于威利改良鱼饵委托的报酬，委托没做完时加工台不会列出这条（据 Fishing.Gameplay.metadata.json:2494-2525; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68）'
related:
  - 'gf_rat_dung_bait'
  - 'gf_durable_fish_mince_bait'
  - 'gf_durable_glass_bait'
  - 'gf_processing_station'
notes: '价格 39，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久 30，是基础鼠屎球的两倍，效果数值不变；简易钓鱼与出海各记各的耐久（据 Fishing.Items.bait.json:106-131; TackleShop/FishingBaitRuntime.cs:82; TackleShop.Logic.Items/BaitRules.cs:5-12）'
---
