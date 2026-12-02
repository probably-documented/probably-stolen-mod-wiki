---
item_id: 'visual_probe_20261031_three.new_43'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 500, 食用菌与谷物做的咸味营养膏, 占 2×3; 品类 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 旧存档里已有的实例仍可直接吸食'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1182-1203、ProbableFoodPack/ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 21, 与辣咖喱味同价; 退役不影响交易, 旧存档实例摆上柜台后仍按原版 FOOD 流程结算'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1191-1201、ProbableFoodPack/ItemCatalog.cs:2058-2063、ProbableFoodPack/ItemCatalog.cs:2032-2040'
  - type: 'limit'
    text: '退役: 定义里 Retired=true, SpawnWeight 直接把字面量 Weight 10 折成 0, 商贩池的 Eligible 过滤和 F9 菜单注册都会跳过它, 新存档没有正常途径拿到'
    source: '据 ProbableFoodPack/ItemCatalog.cs:1185、ProbableFoodPack/ItemDef.cs:43-53、ProbableFoodPack/NpcOrdinaryPool.cs:10-20、ProbableFoodPack/ItemModule.cs:38-50'
sources:
  - source: '旧存档遗留'
    detail: 'Register 遍历全部定义、不按 Retired 过滤, 所以它照样注册进物品目录; 退役只停掉新的获取途径, 旧版本存档里已经存在的实例读档后能继续吃、继续卖(据 ProbableFoodPack/ItemCatalog.cs:2032-2040、ProbableFoodPack/ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.new_41'
  - 'visual_probe_20261031_three.new_42'
  - 'visual_probe_20261031_three.new_45'
  - 'visual_probe_20261031_three.new_08'
notes: '测试版本里已退役: 字面量 Weight 仍是 10, 但 SpawnWeight 为 0, 既不进商贩报价池也不进 F9 调试菜单, 仍在物品目录中, 旧存档实例可继续使用. 价格 21, 占 2×3 格(宽 2 × 高 3), 热量 500, 非罐头非肉类(Canned=false, Meat=false); Chill=false. 四款营养膏里只有它被标退役, 菌菇系另两件是菌丝培根(08)与菌菇蒸包(37)(据 ProbableFoodPack/ItemCatalog.cs:1182-1203、ProbableFoodPack/ItemCatalog.cs:1119-1139、ProbableFoodPack/ItemDef.cs:43-53).'
---
