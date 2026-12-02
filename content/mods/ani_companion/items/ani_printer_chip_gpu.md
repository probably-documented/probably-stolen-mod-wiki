---
item_id: 'ani_printer_chip_gpu'
mod: 'ani_companion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机（芯片带 PRINTER_CHIP_TAG，打印机侧要求 PRINTER_TAG），再补 6 份普通电子件（common_electronic）与 3 份 3D 打印塑料（printer_plastic），工作量 48，出 1 张废料卡'
    source: '据 AniMiner.cs:340-354'
  - type: 'limit'
    text: '只对应废料卡这一种产物，没有别的配方；想要工业卡得换工业卡打印芯片，想要旗舰卡则根本没有芯片可打印'
    source: '据 AniMiner.cs:347-368、AniMiner.cs:136-158'
  - type: 'sell'
    text: '退役枪匠摆出来时单价 400，是显卡线里最便宜的一档；自己不用也可以当普通货物转手'
    source: '据 AniMiner.cs:347、AniMiner.cs:883-891'
sources:
  - source: '退役枪匠到店'
    detail: '矿机线解锁后，退役枪匠每次到店、主对话结束时看一次概率：中了摆工业卡打印芯片，没中摆显卡打印芯片'
    probability: '显卡打印芯片 90%，与工业卡打印芯片互斥（据 AniMiner.cs:847-901）'
related:
  - 'ani_gpu_scrap'
  - 'ani_printer_chip_gpu2'
  - 'ani_miner'
  - 'ani_gpu_industrial'
notes: '单价 400、带 PRINTER_CHIP_TAG，图标沿用原版 printer_chip2；打印消耗 6 普通电子件 + 3 打印塑料（据 AniMiner.cs:342-352）。'
---
