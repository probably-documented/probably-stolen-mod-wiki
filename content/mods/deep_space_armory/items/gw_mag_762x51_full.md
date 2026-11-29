---
item_id: 'gw_mag_762x51_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 7.62×51 的六把枪（M110、HK417、PSG-1、WA2000、FAL、G3A3）：火力 +15%，人机工效不减，可靠性基础值 3；一匣 20 发，比 7.62×39 同款少 10 发。'
    source: '据 MagItems.cs:81-105、MagContent.cs:153、GunsContent.cs:587、GunsContent.cs:613、GunsContent.cs:740、GunsContent.cs:798、GunsContent.cs:1106、GunsContent.cs:1131'
  - type: 'process'
    text: '灌装机普通模式：gw_mag_762x51 空匣 1 只、金属锭 1、废金属 1，工作量 20，一匣 20 发；本口径单盒只值 85，比 7.62×39 的 100 便宜。'
    source: '据 MachineController.cs:681-757、MagContent.cs:133-137、MagContent.cs:205-222'
  - type: 'sell'
    text: 'AMMUNITION 类型：代理人预算 800 + 天数×20，铁血建筑师预算 500 + 天数×10，两边的收购标签都含 AMMUNITION，折算率 100%。'
    source: '据 MagItems.cs:33-34、Suppliers.cs:543-554、Suppliers.cs:1225-1238'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空匣连同一盒的金属锭与废金属放进进料格，普通模式工作量 20 出本件；一次最多扫 24 只空匣，按合计工作量推进。（据 MachineController.cs:708-757、MagContent.cs:205-222）'
related:
  - 'gw_mag_762x51'
  - 'gw_mag_762x51_ap'
  - 'gw_mag_762x51_high_full'
  - 'gw_gun_fal'
  - 'gw_machine_ammo'
notes: '价格 105，等于空匣 20 加一盒 85；占 2×2，不能叠放；违禁等级 1，I 级枪证可转为受限 1 类；弹药类型 NORMAL_AMMO（据 MagContent.cs:216-221、MagItems.cs:21-40、ArmoryPermits.cs:43-51）。'
---
