---
item_id: 'ce_opening_pick'
mod: 'CyberElectronics'
title: ''
usage:
  - type: 'use'
    text: '在工作台把撬片拖到电池或连接排线上拆件；拆件动作表里电池和排线归撬片，充电小板与摄像头归螺丝刀，芯片归焊接工具，外壳归吸盘，拿错工具会提示该部件要用哪件工具。'
    source: '据 CyberElectronics.decompiled.cs:69029-69043、66859-66862'
  - type: 'use'
    text: '教学机流程用它取出旧电池：先吸盘取壳、检测仪点外壳和电池，再拿撬片把旧电池挑到台面，随后才能换新电池。'
    source: '据 CyberElectronics.decompiled.cs:113995、114818-114874'
sources:
  - source: '手机维修用品商人'
    detail: '每周 day%7=5（第 5、12、19 天）来访，货单工具槽固定含撬片；工具到手后挂进工作间工具挂板即可反复取用。(据 CyberElectronics.decompiled.cs:90598-90605、80227-80231、91142-91232)'
    probability: '每 7 天一次'
related:
  - 'ce_suction_cup'
  - 'ce_multimeter'
  - 'ce_cleaning_brush'
  - 'ce_repair_kit_t1'
notes: '价格 15，占 2×2，普通品质，工具挂板第 2 格（据 CyberElectronics.Content.catalog.json:311-321；CyberElectronics.decompiled.cs:93181-93195）。拆下大多数活动部件会掉 10 点完好度，主板不扣；技能和特定附魔可减免这次损耗（据 CyberElectronics.decompiled.cs:64189-64199）。'
---
