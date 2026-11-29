---
item_id: 'gw_gun_hand_cannon'
mod: 'deep_space_armory'
usage:
  - type: 'limit'
    text: '收藏品，不建改装窗口：没有枪托、导轨、弹匣这些槽位，也没有口径弹匣可装，只能当奢侈品摆柜台或放店里估价。'
    source: '据 GunItems.cs:115-118、GunItems.cs:399-432'
  - type: 'sell'
    text: '枪械批发商按定义价 95 原价上架；原版倒卖商转手才加价，标 95×1.6 ≈ 152。'
    source: '据 AntiqueTrade.cs:103-110、AntiqueTrade.cs:143-168'
  - type: 'limit'
    text: '没有制造配方：数控机床的枪械配方只遍历现代枪表，古董不在其中，拿到手只能靠商人库存或开箱。'
    source: '据 MachineRecipes.cs:39-46、AntiqueTrade.cs:85-112'
sources:
  - source: '枪械批发商'
    detail: '开店天数至少 6 且能被 9 整除时上门，从 14 把收藏古董里随机洗出 3 到 5 把，按定义价摆在柜台上；另外还有 5% 概率带一把 BFG 9000（据 AntiqueTrade.cs:33-57、AntiqueTrade.cs:85-112）。'
    probability: '到访时被抽中约 21% 至 36%'
  - source: '原版倒卖商（Scalper）'
    detail: '倒卖商对白结束后掷点：35% 从 14 把收藏古董里抽一把，加价 1.6 倍上柜台；剩下 15% 换一只黑市小箱（据 AntiqueTrade.cs:137-178）。'
    probability: '到访时 35% × 1/14，约 2.5%'
  - source: '黑市小箱'
    detail: '小箱 19 个枪械权重里手铳只有 0.8（池内合计 91.3），是箱子里最冷门的一把（据 CratesContent.cs:15-46、CrateItems.cs:255-303）。'
    probability: '单次权重 0.8/91.3，约 0.9%'
related:
  - 'gw_gun_matchlock'
  - 'gw_gun_wheellock'
  - 'gw_crate_black_small'
notes: '价格 95、占 4×1；违禁等级 0，枪证豁免分支不会碰到它（据 EarlyGunsContent.cs:76-94、ArmoryPermits.cs:8-41）；定义表里写着火力 58、精度 20、可靠性 22，但收藏品不走 GunHelper 装配，这些数只留在源码里（据 GunItems.cs:399-432）。'
---
