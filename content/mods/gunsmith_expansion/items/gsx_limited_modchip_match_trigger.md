---
item_id: 'gsx_limited_modchip_match_trigger'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '到手时封在袋中：在物品上激活（双击）拆封，移除 GSX_LIMITED_CHIP_BAGGED 标记与容器提示、外观从袋图换成芯片图；拆封前打印机因缺少所需机器标记而拒绝开工。'
    source: '据 LimitedChip.cs:99-108、LimitedChip.cs:126-142、zh.csv:930'
  - type: 'craft'
    text: '拆封后插进打印机芯片槽，沿用 x2 竞赛扳机芯片的配方：进度 20，吃 1 块金属锭加 2 块废金属，每轮产出 2 枚竞赛扳机；配方没标金属件，普通打印机也能跑。'
    source: '据 Production.cs:48-59、Production.cs:248-263、LimitedChip.cs:45-50、LimitedChip.cs:88-98'
  - type: 'limit'
    text: '可打印 4 次，每次完成一轮扣 1 点耐久；耐久掉到 0 就挂上 GSX_LIMITED_CHIP_SPENT 所需标记，此后即使还有材料也不能再打。'
    source: '据 LimitedChip.cs:45-50、LimitedChip.cs:144-156、FinishPrintingPatch.cs:22-28、PrinterCompat.cs:11-18'
  - type: 'sell'
    text: '芯片继承打印机芯片标记，维克丝跳过贴价保护，订单簿与黑市人脉折扣能压价；耐久耗尽后价值按 125 的十分之一取整为 12。'
    source: '据 NightShop.cs:302-362、LimitedChip.cs:27、LimitedChip.cs:45-50、LimitedChip.cs:98、zh.csv:931'
sources:
  - source: '维克丝军械库'
    detail: '1 级货，合同 I 与对应资格到位后挂板，基准价 150，卖到 II 级合同结束（III 级起下架）；同货架完整版 x2 竞赛扳机芯片基准价 300。（据 NightShop.cs:167-168、NightShop.cs:588、zh.csv:929）'
related:
  - 'gsx_modchip_match_trigger'
  - 'gsx_match_trigger'
  - 'gsx_limited_chip_pocket_pistol'
  - 'gsx_limited_chip_ll_pistol'
notes: '本体价值 125、占 1×1，4 次打印耐久，按轮扣耐久，单轮出 2 枚价值 110 的竞赛扳机（据 LimitedChip.cs:45-50、LimitedChip.cs:98-99、Production.cs:50-58、GunMods.cs:67）。完整芯片价值 250，两份副本的售价等于一枚完整版（据 zh.csv:929、zh.csv:931）。'
---
