---
item_id: 'be_xuxu_water_bottle_printer'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '装下面板: 左边电源槽放一块有电的电池, 右边输出区 6×4; 输出区留出空位后点按钮, 每次打印一个空水瓶, 按规格扣 20／40／60 电'
    source: '据 WaterBottlePrinter.cs:65-68,127-135,307-374;MachineTooltipDetails.cs:37-48'
  - type: 'drag-target'
    text: '升级靠把普通电子元件拖到机器上: 一次只收一个(整叠会被退回), 每 6 个升一级, 上限 12 个到 3 级; 2 级解锁细水瓶, 3 级才解锁超级水瓶, 未解锁的按钮点不动'
    source: '据 WaterBottlePrinter.cs:19-25,70-78,186-198,201-305;WaterPrinterUpgrade.cs:7-14'
  - type: 'limit'
    text: '输出区只收它自己打印的三款水瓶; 电量不够、输出区放不下、机器不归自己或正在忙时, 本次打印不生效, 也不扣电'
    source: '据 WaterBottlePrinter.cs:135,213-221,328-351'
  - type: 'sell'
    text: '基础价 300, 摆在四十七的酿酒商店卖, 每次进店补一次货'
    source: '据 WaterBottlePrinter.cs:121-125;FormalShopLayout.cs:32;FormalShop.cs:268-320'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(12,0)有一台, 基础价 300; 每次进店重新上货, 买走后要等下一趟（据 FormalShopLayout.cs:32;FormalShop.cs:268-320）'
related:
  - 'be_xuxu_small_water_bottle'
  - 'be_xuxu_slim_water_bottle'
  - 'be_xuxu_super_water_bottle'
  - 'be_xuxu_basic_battery'
  - 'be_xuxu_connection_pliers'
notes: '价格 300, 占 2×3 格; 满级 12 个电子元件, 升到 3 级要 12 个; 一块初级电池 200 电够打 3 个超级水瓶。(据 WaterBottlePrinter.cs:21-23,123-125;RemainingItems.cs:45)'
---
