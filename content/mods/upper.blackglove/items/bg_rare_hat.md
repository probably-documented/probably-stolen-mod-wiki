---
item_id: 'bg_rare_hat'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '放进店里的任一存储位（柜台、后台、展示柜等，含套在里面的容器）后生效：所有顾客预算 +25%（向上取整），只算一顶，多放不叠.'
    source: '据 Contraband.cs:488-496、587-600; RareHatBudgetCore.cs:55-67'
  - type: 'sell'
    text: '价格 1500，带奢侈品标签，可以当奢侈品卖给客人.'
    source: '据 Contraband.cs:353-378'
  - type: 'story'
    text: '只能从补给箱里开出来：箱内每件货先判 5% 出黄金宾邦，再判 1% 走礼帽分支.'
    source: '据 SupplyMerchant.cs:262-286'
sources:
  - source: '补给箱'
    detail: '补给品商人卖的箱子打开后随机塞 6-8 件货，每件都有一次出礼帽的判定，概率约 1%.(据 SupplyMerchant.cs:239-286)'
  - source: '开发者测试'
    detail: '开发配置 dev_rare_hat 可让补给箱必出礼帽，dev_rare_hat_now 则直接发放.(据 BgConfig.cs:1200-1201、SupplyMerchant.cs:271)'
related:
  - 'bg_golden_idol'
  - 'bg_cloth_fruit'
  - 'bg_supply_box'
notes: '价格 1500、占 2×2 格；只算一顶。描述写箱内「四到六件」，源码是 6 + 随机 0..2 = 6-8 件，以源码为准。(据 SupplyMerchant.cs:262)'
---
