---
item_id: 'ce_multimeter'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'use'
    text: '在工作台拿起检测仪点手机里的部件，读取该部件的完好度、性能、外观和状态；工作台的一键检测也要求工具挂板上有检测仪，否则按钮直接报「需要检测仪」。'
    source: '据 CyberElectronics.decompiled.cs:64768-64772、66835-66845、66898-66901'
  - type: 'use'
    text: '检测结果决定维修用料：部件完好度是 0 到 100 的连续值，只有 0 才算损坏，维修套组按缺失值乘部件系数扣点；先测一遍才知道要备几份套组、修完能回到多少。'
    source: '据 CyberElectronics.decompiled.cs:71134-71160；CyberElectronics.Content.components.json:3-48'
sources:
  - source: '手机维修用品商人'
    detail: '每周第 5、12、19 天这类 day%7=5 的日期来访，货单的工具槽固定含检测仪；同批还带 5 份强化剂、5 份保险剂和其余维修工具。(据 CyberElectronics.decompiled.cs:90598-90605、80227-80231、91142-91232)'
    probability: '每 7 天一次'
related:
  - 'ce_opening_pick'
  - 'ce_cleaning_brush'
  - 'ce_heat_gun'
  - 'ce_repair_kit_t1'
notes: '价格 50，占 3×2，普通品质，工具挂板第 7 格（据 CyberElectronics.Content.catalog.json:347-357；CyberElectronics.decompiled.cs:93181-93195）。只读状态、不消耗部件；部件有污渍时发生的是性能下降，先用清洁刷清污再检测（据 CyberElectronics.decompiled.cs:66818-66825）。'
---
