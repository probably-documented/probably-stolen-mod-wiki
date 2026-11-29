---
item_id: 'gw_sec_badge'
mod: 'deep_space_armory'
usage:
  - type: 'story'
    text: '第二章伦警官突击检查时，只要警徽还在你名下就会被收走：只带警徽时她当场没收并扣治安部声望 10；背包和警徽都在时也是先说「没收这些东西」把警徽拿走，再谈背包的 500 信用点。'
    source: '据 ExecutionerStory.cs:1205-1234、ExecutionerStory.cs:1245-1275'
  - type: 'limit'
    text: '没有任何激活、制造或加工用途，也没有物品类型，只能持有或卖掉；塞进背包、展示柜或垃圾桶都会被搜出来销毁。'
    source: '据 SecLoot.cs:34-52、ExecutionerStory.cs:1324-1381'
  - type: 'sell'
    text: '按 260 的基准价出售或计入资产；unitBaseValue 写的是 0，真正计价的是 SetValue 的 260。'
    source: '据 SecLoot.cs:47-49'
sources:
  - source: '刽子手第一章的收获'
    detail: '和勤务背包一起摆上前台：勤务背包、治安部警徽、绷带 2 个、门禁卡、电击棍，同一批只摆一次；没收后不会再发第二枚（据 ExecutionerStory.cs:817-838、ExecutionerStory.cs:1324-1356）。'
related:
  - 'gw_sec_backpack'
  - 'gw_crate_sec'
  - 'gw_chip_security'
notes: '价格 260、占 1×1；带 GW_SEC_GEAR，没有物品类型也没有违禁等级。除了贴图、1×1 形状与这个标记，源码只写了名字、描述、风味和这两个价格字段，编号没有对应数值（据 SecLoot.cs:34-52）。'
---
