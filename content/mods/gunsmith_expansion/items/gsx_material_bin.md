---
item_id: 'gsx_material_bin'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '把 3D 打印材料拖进去：只收已拥有的废金属、3D 打印耗材、金属锭、枪械零件四类，容器本身、别的容器与不相干的物品都进不去。'
    source: '据 MaterialBin.cs:23、MaterialBin.cs:52'
  - type: 'limit'
    text: '12×6 格的箱内空间；装进非漏斗物品后箱子获得 MATERIAL 类型，清空后该类型自动去掉。'
    source: '据 MaterialBin.cs:43、MaterialBin.cs:65-75'
  - type: 'use'
    text: '当店里的材料中转站：内容物独立保存，装箱与取出时都会刷新箱子的类型标记，装料后按材料归类。'
    source: '据 MaterialBin.cs:53-63、MaterialBin.cs:65-75'
sources:
  - source: '获取途径'
    detail: '反编译缓存里查不到把它放进维克丝清单、四种箱子、打印配方或开局配置的代码，游戏内获取方式待补充。（据 NightShop.cs:47-151、Crates.cs:117-130、Perks.cs:36-73）'
related:
  - 'gsx_crate_parts'
  - 'gsx_chip_pouch'
  - 'gsx_module_cnc_series'
  - 'gsx_printed_part'
notes: '价格 30、12×6 格；无品类，厂商 spacer，贴图沿用原版 Items/items_tool2 的 toolbox_old（据 MaterialBin.cs:11-19、MaterialBin.cs:41-51）。'
---
