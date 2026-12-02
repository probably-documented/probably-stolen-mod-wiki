---
item_id: 'visual_probe_20261031_three.01_all_foods_meat_delight'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 650, 按普通食物初始化(不是罐头), 带肉类标记; 品类是 FOOD / PROCESSED_FOOD / TREAT, 撕开就吃, 走原版进食流程, 不需要再下锅'
    source: '据 ItemCatalog.cs:72-77、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 28, 摆到柜台后按原版 FOOD 交易流程结算; mod 的换货钩子只作用于商贩的进货报价, 不影响它上柜后的售价'
    source: '据 ItemCatalog.cs:71、ItemCatalog.cs:2058-2063'
  - type: 'limit'
    text: '退役: 字面量 Weight 10 在退役后被 SpawnWeight 折成 0, 既不进商贩报价池也不进 F9 调试菜单, 正常游玩拿不到新的; 旧存档里已有的实例仍能正常读档和使用'
    source: '据 ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-50'
sources:
  - source: '旧存档遗留'
    detail: '退役只停掉新的获取途径: 注册表仍收录它(Register 不按 Retired 过滤), 所以旧版本存档里已经存在的实例读档后还在, 也能照常摆上柜台; 新存档没有正常途径刷出(据 ItemCatalog.cs:2032-2040、ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.01_allfoods_meatworld'
  - 'visual_probe_20261031_three.02_all_foods_veggie_delight'
  - 'visual_probe_20261031_three.05_allfoods_corn'
  - 'visual_probe_20261031_three.ingredient_allfoods_margarine'
notes: '价格 28, 占 1×4 格(宽 1 × 高 4), 热量 650, 肉类、非罐头(Canned=false, Meat=true); Chill=false, mod 不额外给它加可冷藏标记. 测试版本里已退役: 字面量 Weight 10, 退役后刷出权重为 0, 不进商贩池与调试物品菜单, 但仍在物品目录中, 旧存档实例可继续使用(据 ItemCatalog.cs:65-80、ItemDef.cs:43-53).'
---
