---
item_id: 'gw_terminal'
mod: 'deep_space_armory'
usage:
  - type: 'use'
    text: '双击（激活）打开「铁血通讯终端」窗口，左栏五个页签：首页、铁血人形图鉴、铁血工造委托、铁血工造服务、铁血采购；底部是铁血声望条，按 0 到 200 显示当前声望。'
    source: '据 TerminalItem.cs:37-42、TerminalUI.cs:500-541、TerminalUI.cs:764-816、TerminalUI.cs:1769-1793'
  - type: 'order'
    text: '采购页整张照抄前哨站货架：民用芯片 300、黑市芯片 500、便携数控机床 620、配件制造机 400、灌装机 600、治安部零件 150、革命军零件 120、高精组件 90，研发解锁的货也会补进来；加进购物车点下单，现金当场扣，货由猎手在下次到访时送到柜台，放不下就留到第二天再送。清单里没有集成电路。'
    source: '据 IronbloodOutpostLocation.cs:15、IronbloodOutpostLocation.cs:63-100、TerminalUI.cs:1095-1160、TerminalUI.cs:1440-1500、ProcurementOrders.cs:116-160、Suppliers.cs:1257-1299'
  - type: 'limit'
    text: '价格 0、占 4×3，带 IMPORTANT_TAG；创建时就被设成已拥有，丢进垃圾桶也不会被清走，卖它换不到钱。'
    source: '据 TerminalItem.cs:24-44、TerminalTrashPatch.cs:8-13'
sources:
  - source: '代理人来访'
    detail: '铁血声望到 20 后，代理人到店时会把它发一台：先试前台，放不下再进货架或后仓，都放不下就销毁并留到下次；发成功写 GW_TERMINAL_GIVEN_V3，一个存档只发一次（据 TerminalItem.cs:12、TerminalItem.cs:153-210、AgentTerminalDeliveryPatch.cs:6-24）。'
related:
  - 'gw_chip_civil'
  - 'gw_machine_cnc'
  - 'gw_part_security'
  - 'gw_fire_control_core'
notes: '价格 0、占 4×3；IMPORTANT_TAG，创建即 owned。采购页的下单价就是前哨站 PriceOf 的结果，治安部零件在那里被加了 25%（据 TerminalItem.cs:24-44、IronbloodOutpostLocation.cs:76-100）。'
---
