---
item_id: 'eleanor_little_toy'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'sell'
    text: '摆上柜台当普通成人用品卖掉，标价 76；妓女线的埃莉诺到店交易时会把它列进拒收名单，放进柜台只触发拒收台词，既不算买也不算卖'
    source: '据 ProstituteClients.cs:262、:278-286、:298-317；SaleWeight.cs:39'
  - type: 'story'
    text: '原版 Eleanor4 的 50 信用点回礼：给她钱并走完那段对话，mod 会把这件玩具直接放到柜台上，同时把剧情推进到第 1 阶段；改走保释线同样能进入后续剧情，但拿不到这件道具'
    source: '据 Patch_Eleanor4_Gift.cs:10、Stage1Accident.cs:31-44、README'
  - type: 'collect'
    text: '除此之外没有专属互动，可以当剧情纪念品留着；自动进货不会把它补进店里'
    source: '据 HomeStock.cs:105；ItemRegistry.cs:104-116'
sources:
  - source: '意外回礼'
    detail: '原版 Eleanor4 首段对话的末节点执行 endAction，把玩具以直接售卖物品的形式放上柜台'
    probability: '给她 50 信用点并走该对话即得（据 README「意外」一节）'
  - source: '妓女线拒收'
    detail: '妓女线交易访问把 eleanor_little_toy 加入 clientBlackIdList，并在 onItemBought / onItemSold 里单独跳过，成交判定不计这件'
    probability: '固定触发（据 ProstituteClients.cs:262、:278-317）'
  - source: '数据'
    detail: '价格 76、占 1×3；类型 HOUSEHOLD_GOOD / ADULT_PRODUCT / ADULT_DILDO；图标借前置 probably_adult_goods 的 dildo_red'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:106-114'
related:
  - 'dildo_red'
  - 'eleanor_sex_diary'
  - 'eleanor_note'
notes: '走保释线进剧情时不发这件回礼（据 README）。妓女线的埃莉诺拒收它，别指望靠它做成交易。'
---
