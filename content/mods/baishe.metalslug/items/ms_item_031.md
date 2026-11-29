---
item_id: 'ms_item_031'
mod: 'baishe.metalslug'
usage:
  - type: 'use'
    text: '拖进载具的军备槽当配件(军备槽共 2 个): 风格 +8, 强化 +3, 火力, 备装与机动不变, 装完载具五维立刻重算'
    source: '据 MsVehicleParts.cs:56;MsVehicleSlots.cs:16-20;MsVehicleStats.cs:126-166'
  - type: 'sell'
    text: '英里(小队, 要有相框才会来)收 MELEE_WEAPON, 摩登收 WEAPON, 托勒密收 CONTRABAND, 三张单子都认刀剑; 叛军士兵自己也在货架上卖它'
    source: '据 MsTradePolicy.cs:32-43,80-89,171-181'
  - type: 'limit'
    text: '带 CONTRABAND, 创建时补上违禁标签, 违禁等级 2'
    source: '据 MsContraband.cs:7-11,29-46'
  - type: 'showcase'
    text: '单件 140 差 5 点够不到展示柜的 145 判定线, 两把 280 就能把普通来客定向成武器买家(叛军士兵, 托勒密士兵, 摩登, 艾伦)'
    source: '据 MsVisits.cs:584-626,649-682'
sources:
  - source: '原版军械掉落表'
    detail: '以 0.8 权重登记进 makeshiftWeaponTable, 和原版拼装武器同表 (据 MsSupply.cs:50-70,165-183,194-209)'
  - source: '叛军士兵货架'
    detail: '叛军士兵的出售货单里有刀剑, 预算 1800; 他只收 MILITARY, FIREARM 与 MEDICAL, 刀剑卖出去换不回他的收购单 (据 MsTradePolicy.cs:80-89)'
related:
  - 'ms_item_032'
  - 'ms_item_033'
  - 'ms_item_055'
  - 'ms_stun_gun'
notes: '价格 140, 占 2×2; 类型 WEAPON|MELEE_WEAPON|TOOL|CONTRABAND|MS; 军备槽把它当载具配件用, 和武器槽, 装备槽是两套槽位 (据 MsVehicleParts.cs:44-68)。'
---
