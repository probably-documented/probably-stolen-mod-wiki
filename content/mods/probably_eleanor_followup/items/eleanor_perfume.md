---
item_id: 'eleanor_perfume'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'spray'
    text: '柜台有客人时激活，消耗 1 次使用次数（共 5 次）向当前客人喷香水；按描述可获得 15% 的买卖折扣，每 3 天自动补满'
    source: '据 ItemRegistry.cs:53-55、:59-89；data 描述'
  - type: 'spray'
    text: '只能对尚未受香水影响的客人使用（香水影响为 0），同一个客人不能叠加喷第二次'
    source: '据 ItemRegistry.cs:67-80'
  - type: 'trade'
    text: '妓女线的埃莉诺到店交易时，把这瓶香水摆上柜台会被她拒收；mod 自带的另一款自补充神经香水同样会被她拒收'
    source: '据 ItemRegistry.cs:91-102、ProstituteClients.cs:283-286、ProstituteDialogue.cs:216-230'
  - type: 'home'
    text: '住进店里后，喷过香水的客人身上带香水影响，做买卖时按神经香水效果结算价格'
    source: '据 HomeStock.cs:2145-2165'
sources:
  - source: '埃莉诺赠送'
    detail: '妓女线第 2 阶段对话进行到第 16 句后、纯洁线王尔德首次上门第 10 句后，她把自己的香水（二手）放到柜台中间；两条线各一次'
    probability: '剧情固定（据 ProstituteClients.cs:141-151、PurityClients.cs:55-61、ClientUtil.cs:96-100）'
  - source: '数据'
    detail: '价格 1000、占 2×3；类型 LUXURY_ITEM；制造商 solana；使用次数 5；每 3 天自动补满；带 IMPORTANT_TAG'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:25-57'
related:
  - 'eleanor_perfume_purity'
  - 'eleanor_perfume_prostitute'
  - 'eleanor_sex_diary'
notes: '三款香水同名，这瓶是普通款（1000，15%）；纯洁线与妓女线款各 2000、25%。喷在客人身上的效果不会叠加。'
---
