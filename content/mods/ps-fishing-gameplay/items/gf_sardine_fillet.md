---
item_id: 'gf_sardine_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量按原版切块记：tiny 100、small 200、normal 300、large 400 千卡，沙丁鱼再大也只有这四档'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-70,134-135; Fishing.Fish.fish.json:102-122'
  - type: 'sell'
    text: '按重量计价：85 信用点/公斤，再乘品质倍率 1/1.1/1.25/1.5/2.0；重量由鱼片分到的热量份额决定，同一件鱼片的售价会随切块差出几倍'
    source: '据 TackleShop/NativeFishMeatPrices.cs:15; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop.Mod.Items.Fish/FishHarvest.cs:52-99'
  - type: 'process'
    text: '能进罐装配方，沙丁鱼按默认油浸适性计分；也能当封装罐头的鱼料做腌制鱼肉，配方把沙丁鱼鱼片列进可选鱼料，但没有品质或价值加成'
    source: '据 TackleShop/FishCanRecipeRules.cs:22-58; TackleShop.assets.fish_processing.json:347-352'
sources:
  - source: '剖沙丁鱼'
    detail: '四种原版鱼块都会归并成 gf_sardine_fillet，并换用沙丁鱼 meat_tiny 贴图；名称取 item.gf_sardine_fillet.name，缺这条翻译时退回沙丁鱼加鱼肉（据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-70,96-146; TackleShop.localization.zh.json:3810）'
related:
  - 'gf_sardine'
  - 'gf_sardine_roe'
  - 'gf_sardine_fry'
  - 'gf_oil_packed_fish'
notes: '占 1×1 格，类型 FOOD；数据里的简介、风味与价格继承原版 tiny_fish_fillet，本仓库读不到原版物品数据；热量 100–400 千卡随切块（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:102-122）'
---
