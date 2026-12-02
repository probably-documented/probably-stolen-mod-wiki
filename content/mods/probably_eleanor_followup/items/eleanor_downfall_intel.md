---
item_id: 'eleanor_downfall_intel'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'loot'
    text: '妓女线第 4 阶段在垃圾场拾荒时的第一件「被丢弃」物品；掷中后当天的拾荒结果会被它替换，且一天最多出一件'
    source: '据 DownfallLoot.cs:16、:56-88'
  - type: 'story'
    text: '三件「被丢弃」物品（情报、配枪、狗牌）都捡到后，乔治奥会带着纸条上门，指路去垃圾场找那双高跟鞋；情报本身没有使用按钮'
    source: '据 VisitScheduler.cs:25-32、DownfallNote.cs:19-84、README'
  - type: 'collect'
    text: '文档类、标价 0，没有买卖或其它互动价值，只能当剧情收藏'
    source: '据 ItemRegistry.cs:187-193'
sources:
  - source: '垃圾场拾荒'
    detail: '仅妓女线第 4 阶段、且拾荒组为 dumpingGroundTG / dumpingGroundFreshTG 时判定；按顺序先出情报，再出配枪，最后出狗牌'
    probability: '基础 16.8343%，第 10 次保底；同一天最多一件（据 DownfallLoot.cs:18-53、:62-88）'
  - source: '数据'
    detail: '价格 0、占 2×2；类型 DOCUMENT；带 IMPORTANT_TAG'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:187-193'
related:
  - 'eleanor_downfall_pistol'
  - 'eleanor_downfall_dogtag'
  - 'eleanor_heels'
notes: '内容是十多个女性的去向记录，属于剧情背景道具。三件都捡到之前不会推进到乔治奥送纸条。'
---
