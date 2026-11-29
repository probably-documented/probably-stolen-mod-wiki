---
item_id: 'gf_blue_crystal_fish'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'sell'
    text: '按重量计价：300 信用点/公斤；体重 500–1500 克，单条约 150–450 信用点，实际价格还随品质浮动'
    source: '据 Fishing.Fish.fish.json:439-474'
  - type: 'process'
    text: '整鱼可进罐装配方，鱼种适合盐渍（FishCanRecipeRules 把蓝晶鱼归到 salt）；切鱼时各尺寸鱼肉都归并为蓝晶鱼片，体重满 1000 克还会额外取出一颗冰晶'
    source: '据 TackleShop/FishCanRecipeRules.cs:37-44; TackleShop.Mod.Items.Fish/FishCuts.cs:30-70; Fishing.Fish.products.json:49-53; TackleShop.Mod.Items.Fish/FishExtraProducts.cs:15-21'
  - type: 'story'
    text: '威利的电话委托会点名要蓝晶鱼；它同时是「双鱼王」图鉴挑战的条件之一（金鱼与蓝晶鱼各钓到一条）'
    source: '据 TackleShop/StoryRuntime.cs:51,1419-1423; TackleShop/FishingProgressRuntime.cs:166-172'
sources:
  - source: '远洋钓鱼（双日池，鱼王）'
    detail: '只出现在碳纤维鱼竿与渔网的鱼池里，基础权重 1；需要剧情第 4 阶段并已解锁高级鱼饵，否则鱼王会被直接过滤掉'
    probability: '单池权重 1（同池权重合计 332），鱼群新闻会临时改写基础权重（据 TackleShop/SimpleFishingRuntime.cs:19,395-420; TackleShop/StoryRuntime.cs:115-127）'
  - source: '循环水养殖'
    detail: '成体放进养殖设施后，成熟雌鱼会产卵；与成熟雄鱼同缸可受精，受精卵孵化成鱼苗，再养大成蓝晶鱼；该鱼种养殖体重上限 10000 克（据 TackleShop/NativeFishFarmRuntime.cs:104-160; TackleShop/NativeFishFarmCore.cs:26）'
related:
  - 'gf_blue_crystal_fish_fillet'
  - 'gf_blue_crystal_fish_roe'
  - 'gf_blue_crystal_fish_fry'
  - 'gf_ice_crystal'
notes: '价格按重量 300/公斤，体重 500–1500 克；鱼种定义占 3×3 格，数据里的占格取自鱼苗贴图 2×2（据 Fishing.Fish.sprites.json:1104-1107）；可入缸暂养，非机械鱼；鱼王需剧情第 4 阶段解锁（据 Fishing.Fish.fish.json:439-474; TackleShop/StoryRuntime.cs:115-127）'
---
