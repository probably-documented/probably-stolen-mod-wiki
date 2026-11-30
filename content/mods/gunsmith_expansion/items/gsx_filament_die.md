---
item_id: 'gsx_filament_die'
mod: 'gunsmith_expansion'
usage:
  - type: 'process'
    text: '对已拥有的液体容器（非酒）使用：容器必须干燥，淀粉每 25 毫升、酸每 2 毫升出 1 份 3D 打印耗材；一次把能做的份数全挤出来，产物放进模头所在容器或店里。'
    source: '据 ChemFilament.cs:52-95、ChemFilament.cs:97-124、ChemFilament.cs:152-173'
  - type: 'craft'
    text: '前置链：营养果丢进搅拌机打碎，容器里得到淀粉和水；加少量酸，再用蒸发器烘干（每晚至少蒸掉 300 毫升水），最后用模头挤出耗材。'
    source: '据 ChemFilament.cs:12-20、ChemFilament.cs:88-95；zh.csv:846-848'
  - type: 'use'
    text: '把鼠标移到容器上会显示进度：湿的是“干燥后可得 N 份”，酸不够是“还缺酸”，都够了是“现可得 N 份”；没淀粉的容器不提示。'
    source: '据 ChemFilament.cs:184-202；zh.csv:744-746'
sources:
  - source: '维克丝军械库'
    detail: '库存等级 1，标价 140；等级不够时不挂。（据 NightShop.cs:129、NightShop.cs:587）'
related:
  - 'gsx_charge_mold'
  - 'gsx_printed_part'
  - 'gsx_chip_printed_part'
  - 'gsx_press_22'
notes: '价值 100、占 2×2；TOOL；折扣不生效：标价 140 的 75% 是 105，低于价值 100 的 1.2 倍 120（据 ChemFilament.cs:10、ChemFilament.cs:39-43、NightShop.cs:303-330）。'
---
