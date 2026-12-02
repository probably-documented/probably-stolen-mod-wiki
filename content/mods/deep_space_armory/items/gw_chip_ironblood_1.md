---
item_id: 'gw_chip_ironblood_1'
mod: 'deep_space_armory'
usage:
  - type: 'mod'
    text: '系列是 civil，插进便携数控机床能造 92 式与格洛克 18 两把民用枪及全部零件，配件制造机做民用系配件，灌装机可做与装 9mm、.45 弹匣；功能和民用芯片相同，加工时锁住、完工取回。'
    source: '据 ChipsContent.cs:53-57、MachineRecipes.cs:23-170、MachineController.cs:255-269、MachineController.cs:639'
  - type: 'limit'
    text: '违禁等级 0，带在身上不算违禁品；但它的价值只有 1，不能代替民用芯片去卖钱。'
    source: '据 ChipsContent.cs:55-57、ChipItems.cs:12-21'
  - type: 'sell'
    text: '基准价 1，出售几乎没有收益；它的用处是当民用芯片用，不是当商品。'
    source: '据 ChipItems.cs:36-38、ChipsContent.cs:56'
sources:
  - source: '代理人首次到访'
    detail: '代理人第一次到店，对白结束时把 1 枚一级权限芯片放在柜台上并立即触发领取；之后代理人再来不会再给（据 Suppliers.cs:321-340、Suppliers.cs:600-628）。'
  - source: '铁血仰慕者礼物'
    detail: '铁血声望到 60（铁血之友）后，每天开店按累计天数掷一次礼物，七种预设之一就是一级权限芯片加一台打印机；连续 12 天没收到时必出（据 IronbloodAdmirerGifts.cs:8-64、IronbloodAdmirerGifts.cs:130-176）。'
    probability: '七分之一，另乘当日触发概率（3% 起，每天加 6%，第 12 天必出）'
related:
  - 'gw_chip_civil'
  - 'gw_chip_ironblood_2'
  - 'gw_machine_cnc'
  - 'gw_gun_g18'
notes: '价格 1、占 1×1；系列为 civil，带 GW_CHIP_TAG、GW_CHIP_SERIES 与 PRINTER_CHIP_TAG，违禁等级 0。它和民用芯片的系列相同，区别只在价格、获取方式和名字（据 ChipsContent.cs:53-57、ChipsContent.cs:15-22）。'
---
