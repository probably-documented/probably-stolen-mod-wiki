---
item_id: 'bg_fried_chicken'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '在夜间服务面板点「炸鸡桶（拥有 N）」并确认：今晚雇人费用 -10%，按向上取整算，用掉一桶。'
    source: '据 NightService.cs:306-321;ServicePanelRunner.cs:839-898,1154-1175;Rules.cs:191-202'
  - type: 'limit'
    text: '只在当天有效，隔夜失效；同一晚只能生效一次，已经在打折时点第二桶不会再加。'
    source: '据 NightService.cs:306-330,716'
  - type: 'sell'
    text: '可以卖给周三上门的违禁品高级商人：他只收违禁品，按 -60% 批发折扣结算，这笔交易不计罪证。'
    source: '据 ContrabandBroker.cs:137-181;BrokerDiscountFeaturePatch.cs:42-77'
sources:
  - source: '乔治奥的货'
    detail: '下层区拾荒者乔治奥上门时从五件货里随机挑两件摆在柜台上，炸鸡桶是其中之一；他摆货时标价 250，并打上赃物标记（热度 30）.(据 GeorgioVendor.cs:101-112,127-157,402-417)'
    probability: '五件里随机两件'
related:
  - 'bg_forged_keycard'
  - 'bg_black_ledger'
  - 'bg_flip_phone'
  - 'bg_bingbong'
notes: '价格 250，占 3×3 格；CONTRABAND；乔治奥标价 250（与原价相同）；折扣最低减到 0.(据 Contraband.cs:625-643;Rules.cs:191-202)'
---
