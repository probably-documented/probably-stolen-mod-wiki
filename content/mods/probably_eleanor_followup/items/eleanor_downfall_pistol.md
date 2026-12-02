---
item_id: 'eleanor_downfall_pistol'
mod: probably_eleanor_followup
title: ''
usage:
  - type: 'loot'
    text: '妓女线第 4 阶段垃圾场拾荒的第二件「被丢弃」物品，捡到情报之后才会轮到它；一天最多出一件'
    source: '据 DownfallLoot.cs:16、:56-88'
  - type: 'weapon'
    text: '类型是武器 / 枪械 / 拼装 / 违禁品 / 限制 1 级 / 可改装，可以当枪用，也能按 MODDABLE 装改装件'
    source: '据 ItemRegistry.cs:196-201'
  - type: 'sell'
    text: '标价 60；同时带 CONTRABAND 与 RESTRICTED_1 标记，属于违禁品'
    source: '据 ItemRegistry.cs:199-200'
sources:
  - source: '垃圾场拾荒'
    detail: '仅妓女线第 4 阶段、拾荒组为 dumpingGroundTG / dumpingGroundFreshTG 时判定；顺序为情报→配枪→狗牌'
    probability: '基础 16.8343%，第 10 次保底；同一天最多一件（据 DownfallLoot.cs:18-53、:62-88）'
  - source: '数据'
    detail: '价格 60、占 4×3；类型 WEAPON / FIREARM / MAKESHIFT / CONTRABAND / RESTRICTED_1 / MODDABLE'
    probability: '据 data/mods/probably_eleanor_followup.json 与 ItemRegistry.cs:196-201'
related:
  - 'eleanor_downfall_intel'
  - 'eleanor_downfall_dogtag'
  - 'eleanor_heels'
notes: '风味文字说捡到时保险开着、弹匣少一发，但代码里没有额外的剧情判定，只是拾荒掉落。'
---
