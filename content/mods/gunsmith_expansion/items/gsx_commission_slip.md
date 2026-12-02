---
item_id: 'gsx_commission_slip'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '双击打开纸张界面，上面写着买家的要求（必要条件和加分项及各自加钱）、已收定金与取货日'
    source: '据 GunsmithExpansion/Commission.cs:367-381、383-412'
  - type: 'order'
    text: '第 4 天起每天开门时 15% 概率来一位定制买家；接下订单才会生成这张凭单，同时从现金里扣走 25% 定金，凭单放进前柜台'
    source: '据 GunsmithExpansion/Commission.cs:13-19、103-111、203、253-273'
  - type: 'limit'
    text: '顾客在 3 天后回来取枪，交货或他离店后凭单都会被销毁；没交货定金照扣'
    source: '据 GunsmithExpansion/Commission.cs:321-365'
  - type: 'limit'
    text: '价值为 0，不能当货卖给顾客，也不能在维克丝那里出售'
    source: '据 GunsmithExpansion/Commission.cs:372-373'
sources:
  - source: '定制买家'
    detail: '普通开局第 4 天起每天开门时 15% 概率刷出，等级只从你已有资格的那几档里挑；接下订单才生成凭单'
    probability: '每天 15%（据 GunsmithExpansion/Commission.cs:13-19、103-111）'
related:
  - 'gsx_vex_card'
  - 'gsx_gunsmith_guide'
  - 'gsx_ll_pistol'
  - 'gsx_riot_gun'
  - 'gsx_conversion_kit'
notes: '定金 = 基础报酬 × 25%，取货间隔 3 天；交货时把定金从你手上扣回去（等于在货款里抵扣），不交货也照扣（据 GunsmithExpansion/Commission.cs:203、253-273、321-353）。'
---
