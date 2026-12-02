---
item_id: 'eleanor_downfall_dogtag'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'loot'
    text: '妓女线第 4 阶段垃圾场拾荒的第三件、也是最后一件「被丢弃」物品；集齐三件后剧情才会推进到乔治奥送纸条'
    source: '据 DownfallLoot.cs:16、:56-88、VisitScheduler.cs:25-32'
  - type: 'sell'
    text: '标价 100；同时带 CONTRABAND / DOCUMENT / JUNK 三种标记，可以当废品或收藏类物品卖出'
    source: '据 ItemRegistry.cs:204-209'
  - type: 'collect'
    text: '金属牌上写着「埃莉诺」，是剧情信物；除此之外没有专属互动'
    source: '据 zh.csv 风味文字与 ItemRegistry.cs:204-209'
sources:
  - source: '垃圾场拾荒'
    detail: '仅妓女线第 4 阶段、拾荒组为 dumpingGroundTG / dumpingGroundFreshTG 时判定；顺序为情报→配枪→狗牌'
    probability: '基础 5.4098%，第 30 次保底；同一天最多一件（据 DownfallLoot.cs:18-53、:62-88）'
  - source: '数据'
    detail: '价格 100、占 1×1；类型 CONTRABAND / DOCUMENT / JUNK'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:204-209'
related:
  - 'eleanor_downfall_intel'
  - 'eleanor_downfall_pistol'
  - 'eleanor_heels'
notes: '三件里掉率最低、保底次数最高的一件。代码只把它当剧情信物，没有额外的剧情分支。'
---
