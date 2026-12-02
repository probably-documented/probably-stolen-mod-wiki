---
item_id: 'bg_bingbong'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '放在店里任何库存区都算持有（前柜、后柜、展示柜、暗格、背包等八处，连容器内部也会被点出来）；夜间暗杀判定的骰点 +1，多只也只算一次，不消耗。'
    source: '据 Contraband.cs:511-529,587-590,620-623;NightService.cs:677-708'
  - type: 'mod'
    text: '与黄金宾邦叠加：普通宾邦 +1、黄金宾邦 +2，各自最多算一份；骰点上到 20 就封顶，掷出 20 时不再加。'
    source: '据 NightService.cs:677-708'
  - type: 'sell'
    text: '没有违禁品标签，可以摆柜台当普通货物卖，不会被当成违禁品；卖给周三上门的违禁品商人也没用，他不收这类货。'
    source: '据 Contraband.cs:255-272;ContrabandBroker.cs:154-156'
sources:
  - source: '乔治奥的货'
    detail: '下层区拾荒者乔治奥上门时从五件货里随机挑两件摆在柜台上（伪造通行证、黑账本、触屏手机、炸鸡桶、宾邦）；已经有一只宾邦时，宾邦不再进货.(据 GeorgioVendor.cs:127-157)'
    probability: '五件里随机两件；已有宾邦时从其余四件里抽两件'
  - source: '乔治奥的定价'
    detail: '他摆宾邦时把标价改成 600，并打上赃物标记（热度 30），两件一起买按 8 折；默认配置下首次约第 6 天来，之后隔 10 到 14 天再来.(据 GeorgioVendor.cs:41-62,101-112,179,402-417)'
related:
  - 'bg_golden_idol'
  - 'bg_rare_hat'
  - 'bg_supply_box'
  - 'bg_black_ledger'
notes: '价格 600，占 3×3 格；不带违禁品标签；同一存档一般只会进一只.(据 Contraband.cs:255-272;GeorgioVendor.cs:141-144)'
---
