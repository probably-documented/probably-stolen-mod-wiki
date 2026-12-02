---
item_id: 'gf_strong_glass_bait'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在加工台合成：琉璃鱼饵×1 加透明膜×1，配好即出；这条配方要先完成威利的改良鱼饵委托（交出四种基础鱼饵，次日拿到改良方法）才会出现'
    source: '据 Fishing.Items.station.json:945-957; TackleShop/AdvancedBaitRecipeRuntime.cs:12,59-68; TackleShop/StoryRuntime.cs:1844-1867'
  - type: 'use'
    text: '出海用：双击把实体转进出航装备库，记录剩余耐久 10；只对巨型鱼影生效，成功率提高 50 个百分点，普通鱼点和血色鱼影不加'
    source: '据 TackleShop/FishingBaitRuntime.cs:103-128,146-166; TackleShop.Logic.Items/BaitRules.cs:23-51; Fishing.Items.bait.json:235-258'
  - type: 'use'
    text: '拾荒用：拖进随身鱼竿的鱼饵槽，把彩虹鱼、玻璃鱼在该钓点里的权重各加 18（强效版是基础 6 的三倍），每轮消耗 1 点耐久，上鱼率固定 50%'
    source: '据 TackleShop/FishingBaitRuntime.cs:241-290; TackleShop/SimpleFishingRuntime.cs:17,384-386,469'
sources:
  - source: '加工台合成'
    detail: '琉璃鱼饵×1 加透明膜×1 即时合成；透明膜是玻璃鱼的额外产物（每 250 克出 1 张），基础琉璃鱼饵本身在渔具铺有售、耐久 15，这条配方把耐久降到 10（据 Fishing.Items.station.json:945-957; Fishing.Items.bait.json:54-79,235-258; Fishing.Fish.products.json:31-36）'
  - source: '斗鱼赛「银湾邀请杯」'
    detail: '40 天一轮里循环第 19 天的 theme_103：冠军给强效琉璃鱼饵 3 个，亚军 1 个，四强只有信用点；这场比赛的八名参赛者里必定抽到一名鱼王当对手（据 Fishing.Tournament.daily-events.json:420-446; TackleShop/FishTournamentRuntime.cs:1422-1432）'
    probability: '冠军 3 个、亚军 1 个；四强没有'
related:
  - 'gf_glass_bait'
  - 'gf_durable_glass_bait'
  - 'gf_transparent_membrane'
  - 'gf_processing_station'
notes: '价格 116，占 1×1 格，类型 FOOD，带 FISHING_BAIT；耐久 10，巨型鱼影 +50 个百分点；图标沿用基础琉璃鱼饵（据 Fishing.Items.bait.json:237-258; TackleShop.Logic.Items/BaitRules.cs:23-51）'
---
