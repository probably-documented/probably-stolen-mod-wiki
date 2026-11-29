---
item_id: 'be_trade_perfume'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '在自己的店里对当前顾客用一次: 这一位成交时你卖给他的东西售价 +20%, 收他东西的买价 -20%; 客人一换就失效, 下一位得重新喷'
    source: '据 RemainingConsumables.cs:96-114,324-365'
  - type: 'limit'
    text: '同一位顾客只能吃一次香水: 他身上的香水影响还没散(perfumeInfluence 不为 0)时, 瓶子上根本不出现使用键, 只能等下一批客人'
    source: '据 RemainingConsumables.cs:46-64'
  - type: 'sell'
    text: '基础价 400, 一瓶 5 次, 每用掉一次价值降 80; 用剩的也能按残值卖'
    source: '据 RemainingItems.cs:109,251-258,311-326'
  - type: 'limit'
    text: '与另两瓶香水不同, 它不带违禁标签: 治安部安检翻到不会按走私品处理'
    source: '据 RemainingItems.cs:251-258'
sources:
  - source: '四十七的酿酒商店'
    detail: '夜晚去酿酒商店, 8,13 号货架摆着一瓶, 基础价 400; 手上已经有一瓶时这件不上货, 用光了才会再补（据 FormalShopLayout.cs:71;FormalShop.cs:283-320;RemainingItems.cs:109）'
related:
  - 'be_freedom_perfume'
  - 'be_contraband_perfume'
  - 'be_nini_card'
notes: '价格 400, 占 2×2 格; 每次折价 80, 折价按剩余次数结算。(据 RemainingItems.cs:109,311-326)'
---
