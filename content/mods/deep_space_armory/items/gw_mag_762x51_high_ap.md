---
item_id: 'gw_mag_762x51_high_ap'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 M110、HK417、PSG-1、WA2000、FAL 或 G3A3：火力 +35%，与 7.62×39 加长穿甲匣并列本 mod 最高加成；人机工效 −6，可靠性基础值 2，一匣 40 发穿甲弹。'
    source: '据 MagItems.cs:81-105、MagContent.cs:153、GunsContent.cs:587、GunsContent.cs:613、GunsContent.cs:740、GunsContent.cs:798、GunsContent.cs:1106、GunsContent.cs:1131'
  - type: 'process'
    text: '灌装机穿甲模式：空加长匣 1 只、金属锭 2、废金属 2，工作量 40；本口径的穿甲档与普通档材料完全一致，只是产出不同。'
    source: '据 MachineController.cs:681-757、MagContent.cs:140-153、MagContent.cs:224-241、MagContent.cs:245-253'
  - type: 'limit'
    text: '违禁等级 2，需要 II 级枪证才能洗成受限 2 类；无证时它同时是违禁品与穿甲弹药，代理人并不拒收违禁品，仍按 ARMOR_PIERCING_AMMO 计价。'
    source: '据 MagContent.cs:235-241、MagItems.cs:30-40、Suppliers.cs:538、ArmoryPermits.cs:43-51'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空加长匣的穿甲目标 id 指向本件，面板切到「穿甲弹」才走这条配方；普通档同一只空匣出的是 210 价位的满匣，所以灌装前要选对档。（据 MagItems.cs:52-60、MachineController.cs:157-168、MagContent.cs:235-241）'
related:
  - 'gw_mag_762x51_high'
  - 'gw_mag_762x51_high_full'
  - 'gw_mag_762x51_ap'
  - 'gw_gun_wa2000'
  - 'gw_machine_ammo'
notes: '价格 330，等于空匣 40 加两盒 145×2；占 2×3，不能叠放；违禁等级 2，物品类型 AMMUNITION，弹药类型 ARMOR_PIERCING_AMMO（据 MagContent.cs:235-241、MagItems.cs:21-40）。'
---
