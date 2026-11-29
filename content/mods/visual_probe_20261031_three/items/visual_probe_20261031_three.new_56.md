---
item_id: 'visual_probe_20261031_three.new_56'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 900, 2×2 四格, 每格 225 卡; 品类 FOOD / PROCESSED_FOOD / TREAT, 是这批口粮里唯一 Canned = true 的一件, 开罐即食'
    source: '据 ItemCatalog.cs:1381-1392、ItemCatalog.cs:2070'
  - type: 'use'
    text: '拿放走罐头音效: AudioKind = 0 但 Canned = true, 所以 Create 的音效分支跳过玻璃与铝罐, 落到 InitCannedFood, 而不是纸盒的 InitCartonBox'
    source: '据 ItemCatalog.cs:1386,1391、ItemCatalog.cs:2083-2098'
  - type: 'limit'
    text: '退役: 定义里 Retired = true, 字面量 Weight 10 被 SpawnWeight 折成 0, 既不进商贩换货池, 也不注册 F9 的 Spawn 入口, 正常游玩拿不到新的'
    source: '据 ItemCatalog.cs:1375,1390、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-48'
  - type: 'sell'
    text: '仍能卖: 目录里照样注册了工厂, 旧存档里剩下的罐头可以上柜, 标价取 d.Value = 36, 顾客按原版 FOOD 流程结算'
    source: '据 ItemCatalog.cs:2032-2040,2058、VendorSpawning.cs:401-430'
sources:
  - source: '旧存档遗留'
    detail: '退役只停掉新的获取途径: Register 不按 Retired 过滤, 目录里照样有这件, 所以旧版本存档里已经存在的实例读档后还在, 也能照常食用和上柜; 新存档没有正常来源, 摊位与换货两条路都把它排除了(据 ItemCatalog.cs:2032-2040、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12)'
related:
  - 'visual_probe_20261031_three.new_80'
  - 'visual_probe_20261031_three.new_54'
  - 'visual_probe_20261031_three.new_55'
  - 'visual_probe_20261031_three.new_50'
notes: '价格 36, 占 2×2 格(宽 2 × 高 2), 热量 900, 罐头非肉类(Canned=true, Meat=false), 字面量权重 10(退役后为 0); Chill=false, IsDrink=false, AudioKind=0. 测试版本里已退役: 仍注册在物品目录中, 但刷出权重为 0, 也不进调试物品菜单; 它和另外 7 件退役食品(含 new_43、new_80)一样, 新档只剩零获取途径. 每元 25 卡, 与真空冷食餐块并列本批第二划算, 退役后这档性价比已经用不上; 名称与描述来自 zh.csv:129-130(据 ItemCatalog.cs:1372-1394、ItemDef.cs:43-53).'
---
