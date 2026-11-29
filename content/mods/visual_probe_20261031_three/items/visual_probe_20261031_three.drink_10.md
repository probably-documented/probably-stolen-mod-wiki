---
item_id: 'visual_probe_20261031_three.drink_10'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 30, 1×2 的罐装合成茶; 品类 FOOD / BREVAGE / TREAT, Canned=false, 按原版饮品流程饮用'
    source: '据 ItemCatalog.cs:1657-1665、ItemCatalog.cs:2070'
  - type: 'use'
    text: '冷藏: Chill=true; 原版冰箱判 false 时补丁按定义返回 true, 与同批茶饮一致. 音效 AudioKind=2 走铝罐'
    source: '据 ItemCatalog.cs:1664-1668、ItemCatalog.cs:2083-2098、ChillablePatch.cs:5-11'
  - type: 'use'
    text: '「仿茶香料」只是描述: ItemDef 没有原料或品质字段, 建物品只按热量、罐头、肉类初始化, 合成与否不影响数值'
    source: '据 ItemDef.cs:5-41、ItemCatalog.cs:2064-2071'
  - type: 'limit'
    text: '退役: 定义里 Retired=true, 字面量 Weight 9(全名册第二高)被 SpawnWeight 折成 0, 不进换货池、不注册 F9 入口, 也不在饮冰室的名单里'
    source: '据 ItemCatalog.cs:1651,1666、ItemDef.cs:43-53、NpcStock.cs:18、ItemModule.cs:41-50'
sources:
  - source: '旧存档遗留'
    detail: '注册不按 Retired 过滤, 目录里仍有这件, 旧存档里已经存在的实例读档后能继续饮用和上柜; 新存档拿不到新的(据 ItemCatalog.cs:2032-2040、ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.drink_02'
  - 'visual_probe_20261031_three.drink_04'
  - 'visual_probe_20261031_three.drink_07'
  - 'visual_probe_20261031_three.drink_12'
notes: '价格 15, 占 1×2 格(宽 1 × 高 2), 热量 30, 非罐头非肉类, 字面量权重 9(退役后为 0); Chill=true, IsDrink=true, AudioKind=2. 名称与描述来自 zh.csv:155-156. 测试版本里已退役: 15 元与另一件退役的无气真水并列全名册最低价, 热量 30 是本批最低(脉冲强化提神茶为 40); 退役后它既不上架也不出现在调试菜单(据 ItemCatalog.cs:1648-1669、ItemCatalog.cs:741-760、ItemDef.cs:43-53).'
---
