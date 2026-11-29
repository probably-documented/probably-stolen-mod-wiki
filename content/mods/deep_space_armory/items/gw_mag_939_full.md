---
item_id: 'gw_mag_939_full'
mod: 'deep_space_armory'
usage:
  - type: 'drag-target'
    text: '装进 VSS、9A-91、AS Val 或 OTs-14：火力 +15%，人机工效不扣，可靠性基础值 3；一匣 20 发，这四把枪只有这一种满匣可选，9×39 没有加长版也没有穿甲版。'
    source: '据 MagItems.cs:81-105、GunsContent.cs:820、GunsContent.cs:848、GunsContent.cs:873、GunsContent.cs:902'
  - type: 'process'
    text: '灌装机普通模式：gw_mag_939 空匣 1 只、金属锭 1、打印塑料 1，工作量 20；这是全部口径里唯一用打印塑料灌装的一档。'
    source: '据 MachineController.cs:681-757、MagContent.cs:159、MagContent.cs:216-221'
  - type: 'limit'
    text: '违禁等级 1，I 级枪证可转受限 1 类；类型 AMMUNITION、弹药类型 NORMAL_AMMO，切到穿甲模式不会产出任何 9×39 成品。'
    source: '据 MagContent.cs:213-221、MagItems.cs:30-40、ArmoryPermits.cs:43-51、MachineController.cs:442-448'
sources:
  - source: '弹药灌装机（gw_machine_ammo）'
    detail: '空匣身上写死了普通目标 id，机器不插芯片也能读；把空匣和一盒份的金属锭、打印塑料放进进料格，普通模式工作量 20。（据 MagItems.cs:43-51、MachineController.cs:681-757、MagContent.cs:159）'
related:
  - 'gw_mag_939'
  - 'gw_gun_vss'
  - 'gw_gun_ots14'
  - 'gw_gun_9a91'
  - 'gw_machine_ammo'
notes: '价格 140（20 加 120）、占 2×2，不能叠放；违禁等级 1，物品类型 AMMUNITION，弹药类型 NORMAL_AMMO（据 MagContent.cs:159、MagContent.cs:216-221、MagItems.cs:30-40）。'
---
