---
item_id: 'gf_durable_fish_mince_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台合成：鱼肉糜×1 加鱼油×1，配好即出；配方要先完成威利的改良鱼饵委托（交出四种基础鱼饵，次日拿到改良方法）才会在加工台出现'
    source: '据 Fishing.Gameplay.metadata.json:2562-2593; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68; TackleShop/StoryRuntime.cs:1846-1866'
  - type: 'use'
    text: '出海用：双击把实体转进出航装备库，记录剩余耐久（基础上限 30）；普通鱼点成功率提高 25 个百分点，对血色鱼影与巨型鱼影都不生效'
    source: '据 TackleShop/FishingBaitRuntime.cs:103-128,146-166; TackleShop.Logic.Items/BaitRules.cs:31-36'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把净水鱼、火山鱼、独角剑鱼在该钓点里的权重各加 8，每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:236-261,278-290,292-319; TackleShop/SimpleFishingRuntime.cs:17,384-386,469'
sources:
  - source: '加工台合成'
    detail: '鱼肉糜×1 加鱼油×1 即时合成；基础鱼肉糜本身在渔具铺有售，耐久 15，这条配方把耐久翻到 30 而效果不变（据 Fishing.Gameplay.metadata.json:2562-2593; Fishing.Items.bait.json:32-54,156-182）'
related:
  - 'gf_fish_mince_bait'
  - 'gf_fish_oil'
  - 'gf_durable_rat_dung_bait'
  - 'gf_processing_station'
notes: '价格 75，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久 30，基础鱼肉糜为 15；普通鱼点加成对血色、巨型鱼影无效（据 Fishing.Items.bait.json:156-182; TackleShop.Logic.Items/BaitRules.cs:23-51）'
---
