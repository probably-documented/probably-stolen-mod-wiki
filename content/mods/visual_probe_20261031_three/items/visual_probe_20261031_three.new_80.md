---
item_id: 'visual_probe_20261031_three.new_80'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 250, 2×3 格的一包糖豆; 品类 FOOD / TREAT, 非罐头非肉类, 按原版零食流程吃掉, 名称与描述都走 psfood.new_80 的本地化键'
    source: '据 ItemCatalog.cs:1504-1517、ItemCatalog.cs:2055-2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 与合成奶咖、香辣蚯蚓干同价; 占 2×3 格, 是糖果类里最占柜台的一件, 比同价的 1×2 饮料多一倍宽度'
    source: '据 ItemCatalog.cs:1508、ItemCatalog.cs:2058-2063、ItemCatalog.cs:1510-1511'
  - type: 'use'
    text: 'Chill=false, 所以冰箱不收它: 补丁只在原版判定为不可冷藏时把定义里的 Chill 当结果, 这件返回 false; 音效 AudioKind=0 走纸盒一档, 和描述里的「口袋里的糖」相符'
    source: '据 ItemCatalog.cs:1515-1519、ItemDef.cs:35、ChillablePatch.cs:5-11、ItemCatalog.cs:2083-2098'
  - type: 'limit'
    text: '退役: 定义里 Retired = true, 字面量 Weight 8 被 SpawnWeight 折成 0, 既不进商贩报价池也不进 F9 调试菜单; 新存档没有正常途径拿到新的'
    source: '据 ItemCatalog.cs:1502、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-48'
sources:
  - source: '旧存档遗留'
    detail: '注册时不过滤 Retired, 物品 id 与贴图仍在目录里, 读旧档时不会变成空物品, 也能照常摆上柜台结算; 现役定义里没有第二处引用它, 所以新开局只剩存档修改这类外部手段(据 ItemCatalog.cs:1499-1520、ItemCatalog.cs:2032-2040、NpcOrdinaryPool.cs:10-19、ItemModule.cs:38-50)'
related:
  - 'visual_probe_20261031_three.11_leelou_lemon'
  - 'visual_probe_20261031_three.12_leelou_tropical'
  - 'visual_probe_20261031_three.07_holobites_grape'
  - 'visual_probe_20261031_three.new_101'
notes: '价格 21, 占 2×3 格(宽 2 × 高 3), 热量 250, 非罐头非肉类(Canned=false, Meat=false); 字面量 Weight 8, 退役后刷出权重为 0; Chill=false, AudioKind=0. 名称与描述来自 zh.csv:141-142. 已退役: 与小袋装零食那几件(柠檬 / 热带风情 210 卡)相比, 它多 40 卡, 标价 21 元, 还占 2×3 格; 定义里只有 Retired 标记, 退役理由源码没有写(据 ItemCatalog.cs:1499-1520、ItemDef.cs:43-53).'
---
