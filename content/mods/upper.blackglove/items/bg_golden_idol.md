---
item_id: 'bg_golden_idol'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '持有即生效：夜间暗杀判定骰点 +2，与普通宾邦叠加（各只算一份），骰点封顶 20，不消耗。'
    source: '据 NightService.cs:677-708;Contraband.cs:501-509'
  - type: 'use'
    text: '只在补给箱里出：开箱时每件货独立按 5% 判成黄金宾邦，其余按 1% 判稀有礼帽，都没中才从价值 150 以上的货池抽。'
    source: '据 SupplyMerchant.cs:252-275,187-228'
  - type: 'sell'
    text: '没有违禁品标签，可以当普通高价货摆柜台卖，不会被当成违禁品；标价 888。'
    source: '据 Contraband.cs:333-351;ContrabandBroker.cs:154-156'
sources:
  - source: '补给箱'
    detail: '补给品商人每次上门摆 1 个补给箱（标价 888），箱里装 6 到 8 件货，每件先按 5% 判黄金宾邦、1% 判稀有礼帽；箱子上锁，要一次性钥匙卡（补给）才能打开.(据 SupplyMerchant.cs:187-228,262-275,1068-1102)'
    probability: '每件货 5%'
related:
  - 'bg_bingbong'
  - 'bg_rare_hat'
  - 'bg_cloth_fruit'
  - 'bg_supply_box'
notes: '价格 888，占 3×3 格；不带违禁品标签；一箱可能开出不止一个；骰点已经到 20 时 +2 不生效.(据 Contraband.cs:333-351;NightService.cs:690-696)'
---
