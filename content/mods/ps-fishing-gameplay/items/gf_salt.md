---
item_id: 'gf_salt'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '封装罐头的腌制鱼肉配方必需 1–2 份盐：把整鱼或配方点名的鱼片和盐一起放进罐里，2 个游戏日，按投入鱼肉 80% 重量出成品；每多放 1 份盐品质分 +1，配料品质分达到 3 时成品价值再 +25%'
    source: '据 TackleShop.assets.fish_processing.json:219-254,544-547'
  - type: 'craft'
    text: '小鱼、大鱼罐头罐装时的盐腌调料：盐和超级盐都判成 salt 腌法，要和辣椒的辣味、鱼油的油浸三选一，同一罐里调料腌法必须一致'
    source: '据 TackleShop/FishCanRecipeRules.cs:5-20; TackleShop/FishCanBatchCore.cs:44-62'
  - type: 'sell'
    text: '渔具铺卖 5 信用点、每天补 10 份；威利终端的消耗用品分类里盐在免限购名单，按价值 5 结算，可以一次买一大包'
    source: '据 TackleShop/Runtime.cs:44-53; TackleShop/WillyTerminalShopRuntime.cs:9-11; TackleShop/TerminalPurchaseQuota.cs:25-41; TackleShop/TerminalProductCatalog.cs:43-45'
sources:
  - source: '威利渔具铺'
    detail: '渔具铺基础货架摆 10 份盐，和辣椒、鱼油、超级盐一起按天补货，买空后第二天回店会补满（据 TackleShop/Runtime.cs:44-53,240-270）'
    probability: '首批 10 份，之后每天 10 份'
  - source: '威利终端'
    detail: '渔业终端的威利商店把盐放进消耗用品分类，免限购上限 999 件，价格按物品价值 5 结算（据 TackleShop/WillyTerminalShopRuntime.cs:11; TackleShop/TerminalPurchaseQuota.cs:25-41; TackleShop/TerminalProductCatalog.cs:43-45）'
related:
  - 'gf_salted_fish'
  - 'gf_super_salt'
  - 'gf_sealed_can'
  - 'gf_fish_oil'
notes: '价格 5，占 1×1 格，类型 HOUSEHOLD_GOOD；不能吃也不回复口渴；腌制配方里盐放 1–2 份，多放只加品质，不改变成品重量（据 Fishing.Items.seasoning.json:1-17; TackleShop.assets.fish_processing.json:246-254）'
---
