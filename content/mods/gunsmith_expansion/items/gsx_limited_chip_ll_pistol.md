---
item_id: 'gsx_limited_chip_ll_pistol'
mod: 'gunsmith_expansion'
usage:
  - type: 'use'
    text: '出售时套着密封袋：双击激活开袋，去掉 GSX_LIMITED_CHIP_BAGGED 标记和容器提示行，袋图换成芯片图；开袋前它带着所需机器标记，打印机不会收。'
    source: '据 LimitedChip.cs:99-108、LimitedChip.cs:126-142、zh.csv:930'
  - type: 'craft'
    text: '开袋后装进打印机：复制守卫10 整枪芯片的配方，进度 50、吃 3 卷 3D 打印耗材，直接打出一整把守卫10 非致命手枪，不用金属打印模组。'
    source: '据 Printing.cs:149-160、Printing.cs:234-246、LimitedChip.cs:88-98、LimitedChip.cs:39-44'
  - type: 'limit'
    text: '限打 3 次，每次完成打印扣 1 点耐久；耐久归零时追加 GSX_LIMITED_CHIP_SPENT 所需标记，耗尽后彻底罢工。'
    source: '据 LimitedChip.cs:39-44、LimitedChip.cs:144-156、FinishPrintingPatch.cs:22-28、PrinterCompat.cs:11-18'
  - type: 'sell'
    text: '带 PRINTER_CHIP_TAG，结算跳过贴价保护，订单簿与黑市人脉的折扣可以压到它；耗尽后价值按 125 的十分之一取整为 12。'
    source: '据 NightShop.cs:302-362、LimitedChip.cs:27、LimitedChip.cs:39-44、LimitedChip.cs:98、zh.csv:931'
sources:
  - source: '维克丝军械库'
    detail: '0 级货，不需要合同，基准价 150，从开局挂板并一直卖到 II 级合同（III 级起下架）；同货架完整版守卫10 芯片基准价 300。（据 NightShop.cs:164-165、NightShop.cs:588、zh.csv:929）'
related:
  - 'gsx_chip_ll_pistol'
  - 'gsx_ll_pistol'
  - 'gsx_limited_chip_pocket_pistol'
  - 'gsx_limited_modchip_match_trigger'
notes: '本体价值 125、占 1×1，3 次打印耐久，耗尽尾价 floor(125/10)=12（据 LimitedChip.cs:39-44、LimitedChip.cs:98-99）。完整芯片价值 250，两份副本的售价加起来等于一枚完整版（据 Printing.cs:151-159、zh.csv:929、zh.csv:931）。'
---
