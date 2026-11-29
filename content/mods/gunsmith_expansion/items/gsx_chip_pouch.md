---
item_id: 'gsx_chip_pouch'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '打开后是 4×4 共 16 格，只收已拥有、带 PRINTER_CHIP_TAG 的非容器物品；把袋子插进打印机芯片槽，面板上会直接列出袋里的芯片，点一下就能换配方。'
    source: '据 ChipPouch.cs:130-165、ChipPouch.cs:313-428'
  - type: 'use'
    text: '袋里超过 1 枚芯片时，对着袋子点切换会在芯片之间轮换，工具提示顶部显示当前选中的那枚；打印机开工期间袋子会被锁住，停机才解锁。'
    source: '据 ChipPouch.cs:158-163、ChipPouch.cs:228-253、ChipPouch.cs:300-311'
  - type: 'use'
    text: '对打印机用过补给套件后，袋子里的芯片与店里的芯片一样会进配方栏、按配方自动取料；配方栏里还能开「只显示能打印」的过滤。'
    source: '据 ChipPouch.cs:751-793、ChipPouch.cs:905-950、ChipPouch.cs:342-346'
sources:
  - source: '维克丝的军械库'
    detail: '标的是 0 级货，没签合同也挂板；基准价 70，是货架第三页的收纳件。（据 NightShop.cs:124、NightShop.cs:550-609）'
related:
  - 'gsx_chip_carbine'
  - 'gsx_chip_pocket_pistol'
  - 'gsx_autoloader_kit'
  - 'gsx_chip_printed_part'
notes: '价格 50、占 2×2；4×4 容量 16，两者都是常量（据 ChipPouch.cs:73-77、ChipPouch.cs:132-141）。她按 70 挂且不给折扣：非芯片要折后价不低于价值 1.2 倍才让利，这件折后只有 52.5，低于 60 的门槛（据 NightShop.cs:303-330）。袋子与补给套件都挂在原版打印机上，别的 mod 换掉打印机时这两项对它失效（据 PrinterCycle.cs:112-128）。'
---
