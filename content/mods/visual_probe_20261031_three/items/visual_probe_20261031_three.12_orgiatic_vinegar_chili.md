---
item_id: 'visual_probe_20261031_three.12_orgiatic_vinegar_chili'
mod: 'visual_probe_20261031_three'
usage:
  - type: 'eat'
    text: '食物本体: 热量 550, 醋酸与辣椒调味的即食营养糊, 软包装占 3×2; 品类是 FOOD / PROCESSED_FOOD / TREAT, 非罐头非肉类, 撕开包装直接吸食'
    source: '据 ItemCatalog.cs:262-269、ItemCatalog.cs:2070'
  - type: 'sell'
    text: '上柜零售: 标价取 d.Value = 26, 摆到柜台后按原版 FOOD 交易流程结算; Canned=false 且 AudioKind=0, 拿起放下走纸盒音效'
    source: '据 ItemCatalog.cs:263、ItemCatalog.cs:2058-2063、ItemCatalog.cs:2082、ItemCatalog.cs:2095-2098'
  - type: 'limit'
    text: '退役: 字面量 Weight 12 被 SpawnWeight 折成 0, 既不进商贩报价池也不进 F9 调试菜单, 新存档没有正常途径拿到'
    source: '据 ItemCatalog.cs:257、ItemDef.cs:43-53、NpcOrdinaryPool.cs:12、ItemModule.cs:41-50'
sources:
  - source: '旧存档遗留'
    detail: '退役只停掉新的获取途径: Register 按全部定义注册, 不按 Retired 过滤, 旧版本存档里已经存在的实例读档后仍能使用, 也能照常摆上柜台结算(据 ItemCatalog.cs:2032-2040、ItemDef.cs:43-53)'
related:
  - 'visual_probe_20261031_three.10_orgiatic_omniflave'
  - 'visual_probe_20261031_three.11_orgiatic_salsa_agave'
  - 'visual_probe_20261031_three.15_organic_strawberry'
  - 'visual_probe_20261031_three.16_organic_caramel'
notes: '价格 26, 占 3×2 格(宽 3 × 高 2), 热量 550, 非罐头非肉类(Canned=false, Meat=false), 字面量 Weight 12; Chill=false. 测试版本里已退役: 刷出权重为 0, 不进商贩池与调试菜单, 但仍在物品目录中, 旧存档实例可继续使用. 「有」机食品营养糊一线共三件, 五味(10)与龙舌兰莎莎(11)仍现役, 只有这件被标退役(据 ItemCatalog.cs:254-275、ItemCatalog.cs:212-232、ItemDef.cs:43-53).'
---
