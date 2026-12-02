---
item_id: 'visual_probe_20261031_three.real_water_still'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 0, 1×2 的一罐; 品类 FOOD / BREVAGE / TREAT, 非罐头非肉类, 按 0 卡初始化, 喝下去只补水, 不占当天热量'
    source: '据 ItemCatalog.cs:746-757、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 15, 与 drink_10 并列名册最低价, 比气泡款便宜 3 元、比小可可乐便宜 4 元; 1×2 占格'
    source: '据 ItemCatalog.cs:748-751、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Chill=true, 补丁让机器冰箱收下它, 冰镇过还是无气; AudioKind=0 走纸盒音效, 描述里「密封装罐」是文案'
    source: '据 ItemCatalog.cs:755-759、ChillablePatch.cs:5-11、ItemCatalog.cs:2083-2098'
  - type: 'limit'
    text: '退役: Retired = true, SpawnWeight 为 0, 不进换货池、不进 F9; 饮冰室的饮品名单只收了气泡款, 也没有第二条上门带货线会带它'
    source: '据 ItemCatalog.cs:742、ItemDef.cs:43-53、NpcStock.cs:18、ItemModule.cs:41-48'
sources:
  - source: '旧存档遗留'
    detail: '注册不过滤 Retired, id、贴图与 15 元标价都还在, 旧档里的那一罐读回来能正常喝与上柜; 现役渠道里没有任何一处引用它(据 ItemCatalog.cs:2032-2040、ItemCatalog.cs:739-760、NpcStock.cs:11-26)'
related:
  - 'visual_probe_20261031_three.real_water_sparkling'
  - 'visual_probe_20261031_three.nicola_original'
  - 'visual_probe_20261031_three.spunky_monkey'
  - 'visual_probe_20261031_three.cirrus_cola_corn_lemon'
notes: '价格 15, 占 1×2 格(宽 1 × 高 2), 热量 0, 非罐头非肉类; 字面量 Weight 8, 退役后刷出权重为 0; Chill=true, IsDrink=true, AudioKind=0. 名称与描述来自 zh.csv:69-70. 已退役: 「只卖水, 也足以成为一个卖点」这句在本版只剩旧档里的实例, 气泡款还留在饮冰室的货单上(据 ItemCatalog.cs:739-760、ItemDef.cs:43-53).'
---
