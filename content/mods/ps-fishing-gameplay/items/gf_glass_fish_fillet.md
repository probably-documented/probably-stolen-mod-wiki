---
item_id: 'gf_glass_fish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按切块大小：tiny 100、small 200、normal 300、large 500 千卡'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:267-287'
  - type: 'sell'
    text: '鱼肉按重量卖：85 信用点/公斤，按实际重量结算；罐装的标准份量参考值是 210 克'
    source: '据 TackleShop/NativeFishMeatPrices.cs:19; TackleShop/NativeFishMeatEconomyRuntime.cs:83-113,142-176'
  - type: 'process'
    text: '可以继续进罐装：鱼肉按 210 克一份折算投料量，玻璃鱼本身归到盐渍一档；鱼片不再区分尺寸，四种切块都指向同一件物品'
    source: '据 TackleShop/NativeFishCanningRules.cs:42-80; TackleShop/FishCanRecipeRules.cs:37-44; TackleShop.Mod.Items.Fish/FishCuts.cs:39-71,96-146'
sources:
  - source: '处理玻璃鱼'
    detail: '用刀具处理玻璃鱼时，large、normal、small、tiny 四种原版鱼块都会归并成同一件玻璃鱼鱼片，并沿用自己的名字、图标与 MEAT_FOOD_TAG；热量取对应切块（据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-71,96-146; Fishing.Fish.fish.json:249-287）'
related:
  - 'gf_glass_fish'
  - 'gf_transparent_membrane'
  - 'gf_glass_fish_roe'
  - 'gf_salted_fish'
notes: '数据价格为空，运行时按 85 信用点/公斤重算；占 1×1 格，类型 FOOD，带 MEAT_FOOD_TAG；价格与标准份量据 TackleShop/NativeFishMeatPrices.cs:19、TackleShop/NativeFishMeatEconomyRuntime.cs:142-176'
---
