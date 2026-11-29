---
item_id: 'gf_golden_fish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块：tiny 200、small 300、normal 600、large 1300 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:402-438'
  - type: 'process'
    text: '鱼片可继续进罐装配方：罐装流程接受鱼肉，按 MEAT_FOOD_TAG 归到黄金鱼种，适性为默认油浸'
    source: '据 TackleShop.Mod.Items.Canning/CanInputReader.cs:25-56,109-133; TackleShop/FishCanRecipeRules.cs:22-58'
  - type: 'sell'
    text: '按重量计价：68.06 信用点/公斤，再乘品质等级的 1/1.1/1.25/1.5/2.0 倍；鱼片重量由它在整鱼热量里分到的份额决定'
    source: '据 TackleShop/NativeFishMeatPrices.cs:16-29; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192'
sources:
  - source: '剖黄金鱼'
    detail: '处理黄金鱼时，各尺寸的原版鱼块（large_fish_fillet 等）都归并成同一件黄金鱼片；图标与占格换用黄金鱼 meat_tiny 贴图，名称取 item.gf_golden_fish_fillet.name（据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-70,96-146; TackleShop.Mod.ItemHooks/FilletProductsPatch.cs:8-22）'
related:
  - 'gf_golden_fish'
  - 'gf_golden_fish_roe'
  - 'gf_golden_fish_fry'
  - 'gf_canned_goods_rack'
notes: '占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；数据里的简介、风味与价格字段为空（提取时按原版 tiny_fish_fillet 继承），实际价格由 NativeFishMeatPrices 重估；kcal 取决于切块（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:402-438）'
---
