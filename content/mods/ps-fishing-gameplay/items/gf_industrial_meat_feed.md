---
item_id: 'gf_industrial_meat_feed'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '在蚯蚓培育盒里点「生产工业肉饲料」：盒内要攒够 5000 千卡余粮，并有一条成长度 ≥2 的成年蚯蚓；消耗蚯蚓与余粮后产出 1 块 5000 千卡的肉饲料，仓库放不下就整笔回滚，原料不动'
    source: '据 TackleShop/WormHousingRuntime.cs:143-236; TackleShop/WormFeedButtons.cs:13,48'
  - type: 'limit'
    text: '由原版工业鱼饲料改制而来：Create 先取 industrial_fish_feed，再把标识换成 gf_industrial_meat_feed、热量设为 5000 千卡；带 INDUSTRIAL_FISH_FEED_TAG 与 MEAT_FOOD_TAG，是工业鱼饲料的肉类版本'
    source: '据 TackleShop/IndustrialMeatFeedRuntime.cs:53-98; TackleShop.Mod.Items.Setup.Attachments/MeatFeedAttachment.cs:11-16'
  - type: 'limit'
    text: '只能与同类肉饲料合并（两块热量相加），不能拆分，也不能在快捷栏直接使用；拖到别的物品上不会有动作'
    source: '据 TackleShop/IndustrialMeatFeedRuntime.cs:81-98,125-158'
sources:
  - source: '蚯蚓培育盒（生产工业肉饲料）'
    detail: '盒内积到 5000 千卡余粮、并有一条成长度 ≥2 的成年蚯蚓时，消耗蚯蚓与 5000 千卡余粮产出 1 块；产物先进仓库，空间不足会提示「仓库空间不足，未消耗蚯蚓和余粮」（据 TackleShop/WormHousingRuntime.cs:143-236; TackleShop.Mod.Items.Worms/WormHouseOperations.cs:369-400）'
related:
  - 'gf_worm'
  - 'gf_worm_culture_box'
  - 'gf_worm_mash'
  - 'gf_fishery_ecosystem'
notes: '价格 100，类型 FOOD，热量 5000；数据里宽高为 0，占格沿用原版工业鱼饲料的形状；不能拆分、可与同类合并（据 Fishing.Items.worm.json:43-70; TackleShop.Mod.Items.Setup.Attachments/MeatFeedAttachment.cs:11-24）'
---
