---
item_id: 'visual_probe_20261031_three.nicola_original'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 350, 1×2 的一罐; 品类 FOOD / BREVAGE / TREAT, 非罐头非肉类, 走原版进食流程. 定义里 IsDrink=true, 但 Create 只读 Calories / Canned / Meat, 这个字段并不影响生成结果'
    source: '据 ItemCatalog.cs:832-839、ItemCatalog.cs:2051-2071'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 19, 与蓝 / 火焰 / 樱花三款、西柚灵乐玉米柠檬同价; 1×2 是名册里最窄的一档占格'
    source: '据 ItemCatalog.cs:833-836、ItemCatalog.cs:2058-2063'
  - type: 'use'
    text: 'Chill=true, 机器冰箱原版判为不可冷藏时由补丁把它当结果, 所以这罐能放进冰箱; AudioKind=0 走纸盒音效, 与文案里的「碳酸饮料」对不上'
    source: '据 ItemCatalog.cs:840-844、ChillablePatch.cs:5-11、ItemCatalog.cs:2083-2098'
  - type: 'limit'
    text: '退役: Retired = true, SpawnWeight 为 0, 不进商贩报价池也不进 F9 菜单; 它也不在康陶的 30 条货单和饮冰室的 10 条饮品名单里, 所以连上门带货都碰不到'
    source: '据 ItemCatalog.cs:827、ItemDef.cs:43-53、NpcOrdinaryPool.cs:10-19、NpcStock.cs:11-18、ItemModule.cs:41-48'
sources:
  - source: '旧存档遗留'
    detail: '注册不过滤 Retired, 所以 id、贴图与定义都还在, 旧档里已有的那一罐读回来能正常喝、正常摆柜台; 新档没有正常刷出渠道(据 ItemCatalog.cs:2032-2040、ItemCatalog.cs:824-845)'
related:
  - 'visual_probe_20261031_three.nicola_blue'
  - 'visual_probe_20261031_three.nicola_fire'
  - 'visual_probe_20261031_three.nicola_sakura'
  - 'visual_probe_20261031_three.cirrus_cola_corn_lemon'
notes: '价格 19, 占 1×2 格(宽 1 × 高 2), 热量 350, 非罐头非肉类; 字面量 Weight 8, 退役后刷出权重为 0; Chill=true, IsDrink=true, AudioKind=0. 名称与描述来自 zh.csv:77-78. 四款小可可乐除 Key、名称、描述、贴图外字段逐项相同(19 元 / 350 卡 / 1×2 / 权重 8), 退役的这一罐是其中唯一拿不到新的(据 ItemCatalog.cs:824-845、ItemDef.cs:43-53).'
---
