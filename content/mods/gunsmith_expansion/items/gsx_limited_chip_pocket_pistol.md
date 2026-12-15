---
item_id: 'gsx_limited_chip_pocket_pistol'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '拿到时还装在袋子里：对物品激活（双击）拆袋，解除 GSX_LIMITED_CHIP_BAGGED 标记、移除容器提示并把外观换成芯片图；没拆袋前打印机因缺少所需机器标记而不接受它。'
    source: '据 LimitedChip.cs:99-108、LimitedChip.cs:126-142、zh.csv:930'
  - type: 'craft'
    text: '拆袋后插进打印机芯片槽，沿用蝰蛇整枪芯片的配方：进度 50，吃 3 卷 3D 打印耗材，打出一整把蝰蛇 .22 手枪，不需要框架也不需要金属打印模组。'
    source: '据 Printing.cs:134-145、Printing.cs:234-246、LimitedChip.cs:88-98'
  - type: 'limit'
    text: '每完成一次打印耐久减 1，共 3 次；耐久归零后加上 GSX_LIMITED_CHIP_SPENT 所需标记，之后不能再打印。'
    source: '据 LimitedChip.cs:33-38、LimitedChip.cs:144-156、FinishPrintingPatch.cs:22-28、PrinterCompat.cs:11-18、zh.csv:925'
  - type: 'sell'
    text: '它继承了打印机芯片标记，维克丝的价格保护会跳过，订单簿与黑市人脉的折扣都能压价；耐久耗尽后按价值 150 的十分之一兜底。'
    source: '据 NightShop.cs:302-362、LimitedChip.cs:27、LimitedChip.cs:98、zh.csv:931'
sources:
  - source: '维克丝军械库'
    detail: '1 级货，合同 I 与对应资格到位后挂板，基准价 180，直到 II 级合同结束都上架（III 级起下架）；同货架完整版蝰蛇芯片基准价 360。（据 NightShop.cs:153、NightShop.cs:166、NightShop.cs:588、zh.csv:929）'
related:
  - 'gsx_chip_pocket_pistol'
  - 'gsx_pocket_pistol'
  - 'gsx_limited_chip_ll_pistol'
  - 'gsx_limited_modchip_match_trigger'
notes: '本体价值 150、占 1×1，3 次打印耐久，耗尽尾价按 150/10 计（据 LimitedChip.cs:33-38、LimitedChip.cs:98-99）。完整芯片价值 300、可无限打印；售价是完整版芯片的一半（据 Printing.cs:136-144、zh.csv:929、zh.csv:931）。'
---
