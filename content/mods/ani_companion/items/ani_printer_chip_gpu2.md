---
item_id: 'ani_printer_chip_gpu2'
mod: 'ani_companion'
usage:
  - type: 'craft'
    text: '插进 3D 打印机（芯片带 PRINTER_CHIP_TAG，打印机侧要求 PRINTER_TAG），再补 6 份普通电子件（common_electronic）与 3 份枪械零件（gun_part），工作量 120，出 1 张工业卡'
    source: '据 AniMiner.cs:356-370'
  - type: 'limit'
    text: '比显卡打印芯片贵 600、工作量多一倍多（120 对 48），换来的是 16 算力的工业卡；同样只对应这一种产物'
    source: '据 AniMiner.cs:340-370'
  - type: 'sell'
    text: '退役枪匠摆出来时单价 1000；想要工业卡又懒得追投机客的 14 天周期，可以靠这张芯片自己打'
    source: '据 AniMiner.cs:363、AniMiner.cs:883-891'
sources:
  - source: '退役枪匠到店'
    detail: '矿机线解锁后，退役枪匠每次到店、主对话结束时看一次概率：10% 摆工业卡打印芯片，否则摆显卡打印芯片'
    probability: '工业卡打印芯片 10%（据 AniMiner.cs:847-901）'
related:
  - 'ani_gpu_industrial'
  - 'ani_printer_chip_gpu'
  - 'ani_gpu_scrap'
  - 'ani_miner'
notes: '单价 1000、带 PRINTER_CHIP_TAG，图标沿用原版 printer_chip2；打印消耗 6 普通电子件 + 3 枪械零件（据 AniMiner.cs:358-368）。'
---
