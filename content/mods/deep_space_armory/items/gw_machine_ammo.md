---
item_id: 'gw_machine_ammo'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '把空弹匣和灌装材料一起放进材料格，控制区选普通弹或穿甲弹，点开始：一次最多扫描 24 个空匣，按每个匣自带的普通/穿甲编号换成对应满匣，工作量按各匣灌装量累加，材料按每匣用量合计后一次性扣掉。'
    source: '据 MachineController.cs:681-758、MachineController.cs:862-893、MachineController.cs:920-930'
  - type: 'limit'
    text: '没有芯片槽：配置槽位时对 ammo 类型直接拒绝放芯片，界面上也没有「选择配方」按钮；能灌哪些口径由弹匣物品自身带的编号决定，不是芯片。'
    source: '据 MachineController.cs:146-172、MachineController.cs:251-269'
  - type: 'limit'
    text: '9×39 与 .50 BMG 没有穿甲版，切到穿甲再开会提示换回普通模式；数据里的说明写「每批一匣，一晚最多三匣」，与源码不符（源码一次可排 24 匣、没有批数选项），这里以源码为准。'
    source: '据 MachineController.cs:444-447、MachineController.cs:760-779、MagContent.cs:159-162、zh.csv gw.machine.ammo.desc'
sources:
  - source: '铁血工造前哨站货架'
    detail: '前哨站固定货架 8 项里就有灌装机，按物品价值 600 出售，钱当场扣、放得下才成交（据 IronbloodOutpostLocation.cs:15、IronbloodOutpostLocation.cs:76-100、IronbloodOutpostLocation.cs:346-429）。'
  - source: '铁血通讯终端（铁血采购）'
    detail: '终端采购页也能下单灌装机，钱当场扣、次日由配送的猎手送到；适合不想跑前哨站、但手头缺满匣的一晚（据 TerminalUI.cs:1117-1128、TerminalUI.cs:1440-1500、ProcurementOrders.cs:92-100、Suppliers.cs:1304-1312）。'
related:
  - 'gw_machine_cnc'
  - 'gw_machine_parts'
  - 'gw_mag_9mm_full'
  - 'gw_mag_939_full'
  - 'gw_chip_civil'
notes: '价格 600、占 3×4；PowerDraw 9、速度 60，质量比例 3，没有模组槽也没有 PRINTER_TAG；和另外两台一样带 CONTAINER_TAG、manufacture、STANDARD_MACHINE_TAG（据 MachinesContent.cs:33-46、MachineController.cs:203-236）。'
---
