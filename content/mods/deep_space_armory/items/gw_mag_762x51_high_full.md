---
item_id: 'gw_mag_762x51_high_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 7.62×51 的六把枪：火力 +20%，人机工效 −4，可靠性基础值 3；一匣 40 发，是标准满匣的两倍弹量。'
    source: '据 MagItems.cs:81-105、MagContent.cs:153、GunsContent.cs:587、GunsContent.cs:613、GunsContent.cs:740、GunsContent.cs:798、GunsContent.cs:1106、GunsContent.cs:1131'
  - type: 'process'
    text: '灌装机普通模式：gw_mag_762x51_high 空匣 1 只、金属锭 2、废金属 2，工作量 40；材料按两盒计，产出本件而不是标准满匣。'
    source: '据 MachineController.cs:681-757、MagContent.cs:172-175、MagContent.cs:205-222'
  - type: 'sell'
    text: 'AMMUNITION 类型，代理人预算 800 + 天数×20、铁血建筑师预算 500 + 天数×10；一只本件的价格顶两只标准满匣（210 对 105），适合在预算充足的天数里出货。'
    source: '据 MagItems.cs:33-34、Suppliers.cs:532-554、Suppliers.cs:1225-1237'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空加长匣与两盒份材料一起进机器，普通模式工作量 40 出本件；同样的空匣切到穿甲档会变成 330 价位的 gw_mag_762x51_high_ap。（据 MachineController.cs:708-757、MagContent.cs:205-222）'
related:
  - 'gw_mag_762x51_high'
  - 'gw_mag_762x51_high_ap'
  - 'gw_mag_762x51_full'
  - 'gw_gun_g3a3'
  - 'gw_machine_ammo'
notes: '价格 210，等于空匣 40 加两盒 85×2；占 2×3，不能叠放；违禁等级 1，I 级枪证可转为受限 1 类；弹药类型 NORMAL_AMMO（据 MagContent.cs:216-221、MagItems.cs:21-40、ArmoryPermits.cs:43-51）。'
---
