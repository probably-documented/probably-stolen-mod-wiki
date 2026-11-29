---
item_id: 'gf_space_rocket_fish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块尺寸：tiny 100、small 200、normal 500、large 1300 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:978-999'
  - type: 'sell'
    text: '鱼肉按 74.91 信用点/公斤报价，罐头适性标准份量 1148 克，品质倍率与养殖加成照常叠加；带结晶化标记时再 ×1.5'
    source: '据 TackleShop/NativeFishMeatPrices.cs:33; TackleShop/NativeFishMeatEconomyRuntime.cs:142-176; TackleShop/FishPrices.cs:168-196'
  - type: 'process'
    text: '鱼片能继续进罐装与腌制：入料只认带 MEAT_FOOD_TAG 的鱼肉，按太空火箭鱼的油浸适性计分'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:109-133; TackleShop/FishCanRecipeRules.cs:56-58'
sources:
  - source: '处理太空火箭鱼'
    detail: '用刀具处理太空火箭鱼时，四个尺寸的原版切块都会归并成星航鱼片；它有自己的名字与图标，简介是「太空火箭鱼切成的鱼片。」（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-70,96-146; Fishing.Fish.sprites.json:1026-1030; Localization/zh.csv:2616-2617）'
related:
  - 'gf_space_rocket_fish'
  - 'gf_space_rocket_fish_roe'
  - 'gf_space_rocket_fish_fry'
  - 'gf_powder_ember'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；名字、图标与简介来自数据里的独立物品定义，基础价格继承原版 tiny_fish_fillet，热量按切块 100–1300 千卡（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.sprites.json:1026-1030; Fishing.Fish.fish.json:978-999）'
---
