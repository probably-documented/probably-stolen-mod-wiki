---
item_id: 'gf_redtail_fish_fillet'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'eat'
    text: '食物，带 MEAT_FOOD_TAG；热量取决于切块：tiny 300、small 500、normal 1100、large 2900 千卡，四种切块最终都并成这一件赤尾鱼片'
    source: '据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-70,134-135; Fishing.Fish.fish.json:493-513'
  - type: 'sell'
    text: '按重量计价：75.11 信用点/公斤，再乘品质倍率 1/1.1/1.25/1.5/2.0；重量随鱼片在整鱼热量里分到的份额变化，同样的鱼片可能差出好几倍'
    source: '据 TackleShop/NativeFishMeatPrices.cs:24; TackleShop.Mod.Items.Fish/FishPrices.cs:168-192; TackleShop.Mod.Items.Fish/FishHarvest.cs:52-99'
  - type: 'process'
    text: '能进罐装配方，赤尾鱼按辣味适性计分；也能当封装罐头的鱼料做腌制鱼肉，配方把赤尾鱼鱼片列进了可选鱼料，但没有额外加成'
    source: '据 TackleShop/FishCanRecipeRules.cs:45-57; TackleShop.assets.fish_processing.json:419-424'
sources:
  - source: '剖赤尾鱼'
    detail: '用刀处理赤尾鱼时，原版四种尺寸的鱼块都会改挂成 gf_redtail_fish_fillet；名称优先取 item.gf_redtail_fish_fillet.name，取不到才拼成赤尾鱼加鱼肉，图标换成赤尾鱼 meat_tiny 贴图（据 TackleShop.Mod.Items.Fish/FishCuts.cs:39-70,96-146; TackleShop.localization.zh.json:3810）'
related:
  - 'gf_redtail_fish'
  - 'gf_redtail_fish_roe'
  - 'gf_redtail_fish_fry'
  - 'gf_spicy_pickled_fish'
notes: '占 1×1 格，类型 FOOD；数据里的简介、风味和价格都继承原版 tiny_fish_fillet，本仓库读不到原版物品数据；热量 300–2900 千卡随切块，价格随品质浮动（据 TackleShop.Mod.Items.Fish/FishCuts.cs:96-146; Fishing.Fish.fish.json:493-513）'
---
