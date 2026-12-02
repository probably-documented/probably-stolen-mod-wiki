---
item_id: 'gw_mag_45_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 M1911 或沙漠之鹰的弹匣槽：火力 +15%，人机工效不减，可靠性基础值 3；一匣 7 发，标准匣装不进 UMP45。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:258、GunsContent.cs:283、GunsContent.cs:948-949'
  - type: 'process'
    text: '在灌装机里由空匣灌成：进料格里放 gw_mag_45 一只、金属锭 1 与废金属 1，普通模式，工作量 10，产出一只本件；灌装不消耗芯片，机器通电就能干。'
    source: '据 MachineController.cs:681-757、MagContent.cs:132-136、MagContent.cs:216-221'
  - type: 'sell'
    text: '物品类型是 AMMUNITION，代理人按 WEAPON/FIREARM/AMMUNITION 等标签整套收购，预算 800 + 天数×20；铁血建筑师也收弹药，预算 500 + 天数×10，折算率都是 100%。'
    source: '据 MagItems.cs:33-34、Suppliers.cs:532-554、Suppliers.cs:1225-1237'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '把一只 .45 空匣连同一盒的灌装材料一起放进进料格，普通模式下工作量 10 即得；空匣与材料都按只/盒扣，一次最多扫 24 只空匣。（据 MachineController.cs:708-757、MagContent.cs:216-221）'
related:
  - 'gw_mag_45'
  - 'gw_mag_45_ap'
  - 'gw_mag_45_high_full'
  - 'gw_gun_m1911'
  - 'gw_gun_deagle'
  - 'gw_machine_ammo'
notes: '价格 67、占 2×2，不能叠放；违禁等级 1，有 I 级枪证时转为受限 1 类而不是违禁品，无证携带按违禁处理；弹药类型标签写 NORMAL_AMMO（据 MagContent.cs:216-221、MagItems.cs:30-40、ArmoryPermits.cs:43-51）。'
---
