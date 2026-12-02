---
item_id: 'gf_electric_eel_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 100、small 200、normal 500、large 1200 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:134-135; Fishing.Fish.fish.json:225-246'
  - type: 'process'
    text: '可作为鱼肉原料进加工台的腌制、辣味、油浸三类鱼肉配方（配方里登记了 gf_electric_eel_fillet 这一鱼片 id）；罐装流程也按鱼肉接受，鱼种适合油浸'
    source: '据 TackleShop.assets.fish_processing.json:365,712,1032,1352,1690; TackleShop.Mod.Items.Canning/CanInputReader.cs:109-133; TackleShop/FishCanRecipeRules.cs:33-36'
sources:
  - source: '处理光鱼'
    detail: '用刀具处理光鱼时，各尺寸的原版鱼块（eel_fillet 与 small_eel_fillet）都会归并成同一件光鱼片，并沿用光鱼片的名称、图标与标签（据 TackleShop.Mod.Items.Fish/FishCuts.cs:30-70,96-146; Fishing.Fish.fish.json:225-246）'
related:
  - 'gf_electric_eel'
  - 'gf_electric_eel_roe'
  - 'gf_electric_eel_fry'
  - 'gf_conductive_tendon'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；鱼片按重量 52.67 信用点/公斤，品质倍率 1.0–2.0；数据里的物品参数取自 tiny 切块贴图（据 TackleShop/NativeFishMeatPrices.cs:18; TackleShop.Mod.Items.Fish/FishPrices.cs:182-195; Fishing.Fish.sprites.json:619-620）'
---
