---
item_id: 'bg_flip_phone'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '使用后把下一单强制变成上层区加急：赏金 +50%，失败后重试费用翻倍；手机消耗一部。'
    source: '据 Contraband.cs:49-69,203-209;Events.cs:39-46,154-160;Tuning.cs:41-49'
  - type: 'limit'
    text: '只在下一单开单时生效一次，判定结束后清空；连用两部也只按一次加急，第二部照样会被消耗。'
    source: '据 Contraband.cs:49-69,203-209;Events.cs:39-46'
  - type: 'sell'
    text: '可以卖给周三上门的违禁品高级商人：他只收违禁品，按 -60% 批发折扣结算，这笔交易不计罪证。'
    source: '据 ContrabandBroker.cs:137-181;BrokerDiscountFeaturePatch.cs:42-77'
sources:
  - source: '乔治奥的货'
    detail: '下层区拾荒者乔治奥上门时从五件货里随机挑两件摆在柜台上，触屏手机是其中之一；他摆货时把标价改成 500，并打上赃物标记（热度 30）.(据 GeorgioVendor.cs:101-112,127-157,402-417)'
    probability: '五件里随机两件'
related:
  - 'bg_forged_keycard'
  - 'bg_black_ledger'
  - 'bg_fried_chicken'
  - 'bg_bingbong'
notes: '价格 520，占 3×2 格；CONTRABAND；名字叫触屏手机，立绘是翻盖机；乔治奥标价 500；加急是开单事件，不占当晚暗杀判定的道具位.(据 Contraband.cs:764-783;Events.cs:28-46)'
---
