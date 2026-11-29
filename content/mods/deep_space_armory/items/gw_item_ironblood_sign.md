---
item_id: 'gw_item_ironblood_sign'
mod: 'deep_space_armory'
usage:
  - type: 'showcase'
    text: '必须摆在展示柜里（代码只看 showcaseElement）：摆上后，每天的自然到访判定若一个人都没抽中，会从当时可访的铁血人形里按权重补一位（补完仍受每天 2 位的上限约束）；每日轮换访客那条线的中签率也被直接改成 100%。'
    source: '据 NaturalVisits.cs:108-125、NaturalVisits.cs:127-135、IronbloodRotating.cs:168-180'
  - type: 'limit'
    text: '检测只按 id 在展示柜那一格里找，放货架、后桌或仓库都不生效；它占 2×3，不是容器，物品类型是建物品时从原版 sign_food 逐条抄过来的。'
    source: '据 IronbloodSign.cs:71-100、IronbloodSign.cs:42-69、IronbloodSign.cs:20-40'
sources:
  - source: '干扰者（首次到访赠予）'
    detail: '干扰者第 3 天若还没在档案里出现过，会被强制排一次到访；之后走自然到访，基础 6%，展示柜里有奢侈品或磁带时 +10 个百分点。首次对白结束他把灯牌塞进后桌（放不下就上柜台），并用 gw_intruder_sign_given 记住只送一次（据 Suppliers.cs:2663-2672、NaturalVisits.cs:60、NaturalVisits.cs:155-189、Suppliers.cs:809-840）。'
    probability: '首次到访一次，之后不再给'
related:
  - 'gw_chip_ironblood_1'
  - 'gw_chip_ironblood_2'
  - 'gw_gift_ironblood'
  - 'gw_ironblood_note'
notes: '价格 120、占 2×3；建物品时把原版 sign_food 的类型全部复制过来，没有额外标签，unitBaseValue 与价值都是 120（据 IronbloodSign.cs:20-69）。它保底的是「一位」访客，不是额外一位：自然到访已经抽到人时不会再多给。'
---
