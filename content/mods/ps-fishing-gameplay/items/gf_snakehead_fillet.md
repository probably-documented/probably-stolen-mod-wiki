---
item_id: 'gf_snakehead_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块尺寸：tiny 300、small 600、normal 1300、large 3300 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:1056-1077'
  - type: 'sell'
    text: '切黑鱼时走专门的分摊：整鱼价值（含品质与养殖加成）先 ×1.1，再按各产物重量比例分配到每块鱼肉上，所以鱼片卖价看它是从多大的鱼、哪一刀切下来的；没有分摊标记的鱼片才回落到 68.75 信用点/公斤、参考份 2100 克'
    source: '据 TackleShop.Mod.Items.Fish/FishPrices.cs:112-157,168-196; TackleShop/NativeFishMeatPrices.cs:12'
  - type: 'process'
    text: '鱼片能继续进罐装与腌制：入料只认带 MEAT_FOOD_TAG 的鱼肉，按黑鱼的辣味适性计分'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:109-133; TackleShop/FishCanRecipeRules.cs:45-55'
sources:
  - source: '处理黑鱼'
    detail: '用刀具处理黑鱼时，四个尺寸的原版切块（large_fish_fillet 等）都会归并成同一件黑鱼鱼肉；主产物表里没有黑鱼，所以按 id + _fillet 回退命名（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-70,96-146; Fishing.Fish.products.json:1-11）'
related:
  - 'gf_snakehead'
  - 'gf_snakehead_roe'
  - 'gf_snakehead_fry'
  - 'gf_spicy_pickled_fish'
notes: '占 2×2 格，类型 FOOD，带 MEAT_FOOD_TAG；本地化缺 item.gf_snakehead_fillet.name 键，名字用「黑鱼 鱼肉」拼出，简介、风味与基础价格继承原版 tiny_fish_fillet（据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-140,96-146; Fishing.Fish.sprites.json:1189-1193; Localization/zh.csv:3809）'
---
