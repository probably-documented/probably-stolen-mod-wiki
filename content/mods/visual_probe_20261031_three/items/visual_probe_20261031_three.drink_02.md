---
item_id: 'visual_probe_20261031_three.drink_02'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '饮料本体: 热量 40, 2×2 的罐装茶饮, 是这批里热量最低的一件; 品类 FOOD / BREVAGE / TREAT, 走原版饮品流程'
    source: '据 ItemCatalog.cs:1593-1601、ItemCatalog.cs:2070'
  - type: 'use'
    text: '冷藏与音效: Chill=true 所以能进冰箱; AudioKind=2 走 InitAluminumCan, 拿起放下是铝罐音效, Canned=false 只是说不按罐头初始化'
    source: '据 ItemCatalog.cs:1598-1604、ItemCatalog.cs:2083-2098、ChillablePatch.cs:5-11'
  - type: 'use'
    text: '「提神」只写在名称与描述里: ItemDef 没有咖啡因或增益字段, 建物品时只收热量/罐头/肉类三项, 喝下去不会加任何 buff 或加快恢复'
    source: '据 ItemDef.cs:5-41、ItemCatalog.cs:2064-2071'
  - type: 'limit'
    text: '退役: 定义里 Retired=true, 字面量 Weight 8 被 SpawnWeight 折成 0, 既不进商贩换货池也不注册 F9 入口, 正常游玩拿不到新的'
    source: '据 ItemCatalog.cs:1587,1602、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-50'
sources:
  - source: '旧存档遗留'
    detail: '退役只停掉新的获取途径: Register 不按 Retired 过滤, 目录里照样有这件, 所以旧版本存档里已经存在的实例读档后还在, 也能照常饮用和上柜; 新存档没有正常来源(据 ItemCatalog.cs:2032-2040、ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.drink_04'
  - 'visual_probe_20261031_three.drink_07'
  - 'visual_probe_20261031_three.drink_10'
  - 'visual_probe_20261031_three.drink_12'
notes: '价格 20, 占 2×2 格(宽 2 × 高 2), 热量 40, 非罐头非肉类, 字面量权重 8(退役后为 0); Chill=true, IsDrink=true, AudioKind=2. 名称与描述来自 zh.csv:149-150. 测试版本里已退役: 它连饮冰室的酒水单都没进, 只能在旧存档里见到; 同一批的茶饮里它热量最低, 20 元却和 60 卡的永昼缓释提神茶差 8 元(据 ItemCatalog.cs:1584-1605、ItemDef.cs:43-53).'
---
