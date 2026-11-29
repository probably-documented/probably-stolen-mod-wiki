---
item_id: 'gf_ratfish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 100、small 200、normal 300、large 600 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:534-557'
  - type: 'sell'
    text: '鱼片按自身重量标价：117.5 信用点/公斤，再乘鱼的品质倍率（0–4 级为 1.0/1.1/1.25/1.5/2.0）；晶化鱼切出的鱼片再 ×1.5'
    source: '据 TackleShop/NativeFishMeatPrices.cs:25; TackleShop.Mod.Items.Fish/FishPrices.cs:168-195'
  - type: 'process'
    text: '可以放进密封罐做腌制鱼肉、辣味鱼肉或油浸鱼肉，鼠鱼鱼片在三种配方的可选鱼片名单里都占一条'
    source: '据 TackleShop.assets.fish_processing.json:221,417-434,550,766,897,1086'
sources:
  - source: '处理鼠鱼'
    detail: '用刀具处理鼠鱼时，四个原版切块（large_fish_fillet、fish_fillet、small_fish_fillet、tiny_fish_fillet）都会归并成同一件鼠鱼鱼片；鼠鱼没有单独的整鱼鱼肉配方，产品 id 按 id 加 _fillet 生成（据 TackleShop.Mod.Items.Fish/FishCuts.cs:28-75,96-146; Fishing.Fish.products.json:2-12）'
related:
  - 'gf_ratfish'
  - 'gf_ratfish_roe'
  - 'gf_ratfish_fry'
  - 'gf_spicy_pickled_fish'
notes: '占 1×1 格，类型 FOOD；按 117.5 信用点/公斤计价（参考重量 485 克），不是固定价；直接按物品 id 生成时取热量最低的 tiny 切块（据 TackleShop/NativeFishMeatPrices.cs:25; TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.sprites.json:930-932）'
---
