---
item_id: 'bg_black_ledger'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '双击或从道具使用栏使用：烧掉治安部档案里的罪证，一次最多 2000 信用点，从金额最大的罪名开始烧，账本同时消失。'
    source: '据 Contraband.cs:1044-1089,1091-1158'
  - type: 'use'
    text: '罪证总额不超过 2000 时整份档案清空、调查进度归零；超过时按烧掉的比例下调调查进度，没烧完的罪证继续留在档案里。'
    source: '据 Contraband.cs:1063-1081'
  - type: 'limit'
    text: '档案里没有罪证时用不掉也不会消耗，会弹「档案里没有罪证」。'
    source: '据 Contraband.cs:186-196,1027-1042'
  - type: 'sell'
    text: '可以卖给周三上门的违禁品高级商人：他只收违禁品，按 -60% 批发折扣结算，这笔交易不计罪证。'
    source: '据 ContrabandBroker.cs:137-181;BrokerDiscountFeaturePatch.cs:42-77'
sources:
  - source: '乔治奥的货'
    detail: '下层区拾荒者乔治奥上门时从五件货里随机挑两件摆在柜台上，黑账本是其中之一；他摆货时把标价改成 300，并打上赃物标记（热度 30）.(据 GeorgioVendor.cs:101-112,127-157,402-417)'
    probability: '五件里随机两件'
related:
  - 'bg_forged_keycard'
  - 'bg_flip_phone'
  - 'bg_fried_chicken'
  - 'bg_bingbong'
notes: '价格 840，占 3×3 格；CONTRABAND；一次性的，烧完即消失；乔治奥标价 300（源码覆盖 unitValue）.(据 Contraband.cs:743-762;GeorgioVendor.cs:106)'
---
