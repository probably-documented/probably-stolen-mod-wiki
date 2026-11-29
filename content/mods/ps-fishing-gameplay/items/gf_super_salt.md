---
item_id: 'gf_super_salt'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'craft'
    text: '封装罐头的「高级腌制鱼肉（超级盐）」必需 1 份超级盐：整鱼或鱼片和它一起放进罐里，2 个游戏日，按投入鱼肉 80% 重量出腌制鱼肉；每份超级盐给配料品质 +2、成品价值 +30%，品质分到 3 时再额外 +25% 价值'
    source: '据 TackleShop.assets.fish_processing.json:1217-1290,544-547; TackleShop/FishCanRecipeRules.cs:5-20'
  - type: 'craft'
    text: '普通「腌制鱼肉」里也能当可选调料放 1 份（配方本身强制 1–2 份普通盐），同样 +2 品质、+30% 价值；罐装时盐与超级盐都归入 salt 腌法，和辣椒的辣味、鱼油的油浸互斥'
    source: '据 TackleShop.assets.fish_processing.json:221-260; TackleShop/FishCanRecipeRules.cs:5-20; TackleShop/FishCanBatchCore.cs:44-62'
  - type: 'craft'
    text: '加工台配方：梦魇尘×1 + 超级盐×1 + 咖啡因片×1 合成梦魇尘，即时完成'
    source: '据 Fishing.Items.station.json:644-663; Fishing.Gameplay.metadata.json:2085-2115'
  - type: 'sell'
    text: '威利终端把超级盐列在消耗用品、免限购名单里，单次上限 999 件，按物品价值 15 信用点结算；渔具铺首批也摆 5 份'
    source: '据 TackleShop/WillyTerminalShopRuntime.cs:9-11; TackleShop/TerminalPurchaseQuota.cs:25-41; TackleShop/Runtime.cs:44-53'
sources:
  - source: '威利渔具铺'
    detail: '基础货架首批摆 5 份超级盐，和盐、辣椒、鱼油一起按天补货（据 TackleShop/Runtime.cs:44-53,98-129）'
  - source: '威利终端'
    detail: '渔业终端的威利商店把超级盐放进消耗用品分类，免限购上限 999 件（据 TackleShop/WillyTerminalShopRuntime.cs:11; TackleShop/TerminalPurchaseQuota.cs:25-41）'
related:
  - 'gf_salt'
  - 'gf_salted_fish'
  - 'gf_sealed_can'
  - 'gf_chili_pepper'
  - 'gf_blazing_chili_pepper'
notes: '价格 15，占 1×1 格，类型 HOUSEHOLD_GOOD；不能吃也不回复口渴；腌制配方里超级盐最多放 1 份，品质 +2、价值 +30%，不放普通盐也成立（据 Fishing.Items.seasoning.json:18-30; TackleShop.assets.fish_processing.json:1244-1260）'
---
