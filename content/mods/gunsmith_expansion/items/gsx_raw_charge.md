---
item_id: 'gsx_raw_charge'
mod: 'gunsmith_expansion'
usage:
  - type: 'process'
    text: '用炸药成型模具从干燥容器里浇出来：每份扣 25 毫升还原剂加 10 毫升酸，没有别的来路。'
    source: '据 Explosives.cs:257-293'
  - type: 'craft'
    text: '进打印机做成品：3 份坯加 1 个电子件加 1 份耗材，进度 24，出 3 份土制炸药；或 6 份坯加 2 个电子件加 2 份耗材，进度 48，出 2 份塑性炸药。'
    source: '据 Explosives.cs:57-87；zh.csv:1027-1028'
  - type: 'limit'
    text: '违禁 2 级；容器是湿的、或还原剂与酸不够一份时做不出来。'
    source: '据 Explosives.cs:45、Explosives.cs:257-264'
sources:
  - source: '炸药成型模具'
    detail: '在维克丝那里买模具（II 级合同，标价 140），对干燥的还原剂加酸容器使用才浇得出。（据 NightShop.cs:130、Explosives.cs:257-293）'
related:
  - 'gsx_charge_mold'
  - 'gsx_improvised_charge'
  - 'gsx_filament_die'
  - 'gsx_vex_card'
notes: '价值 10、占 2×1；MATERIAL，违禁 2 级（据 Explosives.cs:41-47、Explosives.cs:175-184）。'
---
