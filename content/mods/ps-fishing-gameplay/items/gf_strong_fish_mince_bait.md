---
item_id: 'gf_strong_fish_mince_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台合成：鱼肉糜×1 加发热腺体×1，配好即出；这条配方要先完成威利的改良鱼饵委托（交出四种基础鱼饵，次日拿到改良方法）才会出现'
    source: '据 Fishing.Items.station.json:911-923; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68; TackleShop/StoryRuntime.cs:1844-1867'
  - type: 'use'
    text: '出海用：双击把实体转进出航装备库，记录剩余耐久 10；普通鱼点的成功率提高 50 个百分点，对血色鱼影和巨型鱼影都不生效'
    source: '据 TackleShop/FishingBaitRuntime.cs:103-128,146-166; TackleShop.Logic.Items/BaitRules.cs:23-51; Fishing.Items.bait.json:183-206'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把净水鱼、火山鱼、独角剑鱼在该钓点里的权重各加 24（强效版是基础 8 的三倍），每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:241-290; TackleShop/SimpleFishingRuntime.cs:17,384-386,469'
sources:
  - source: '加工台合成'
    detail: '鱼肉糜×1 加发热腺体×1 即时合成；基础鱼肉糜在渔具铺有售、耐久 15，这条配方把耐久降到 10，换普通鱼点加成从 25 翻到 50 个百分点（据 Fishing.Items.station.json:911-923; Fishing.Items.bait.json:29-54,183-206; TackleShop.Logic.Items/BaitRules.cs:23-51）'
related:
  - 'gf_fish_mince_bait'
  - 'gf_durable_fish_mince_bait'
  - 'gf_heat_gland'
  - 'gf_processing_station'
notes: '价格 99，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久 10，普通鱼点 +50 个百分点，血色鱼影与巨型鱼影无效；图标沿用基础鱼肉糜（据 Fishing.Items.bait.json:185-206; TackleShop.Logic.Items/BaitRules.cs:23-51）'
---
