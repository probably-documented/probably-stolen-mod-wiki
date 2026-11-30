---
item_id: 'ani_gpu_scrap'
mod: 'ani_companion'
usage:
  - type: 'use'
    text: '插进矿机面板的「显卡」槽（只收 GPU_TAG），一张占 5×3，最多同时插 4 张；这一张提供 5 算力，没有功耗惩罚'
    source: '据 AniMiner.cs:226-241、AniMiner.cs:302-327'
  - type: 'craft'
    text: '用显卡打印芯片在 3D 打印机里造：芯片之外再补 6 份普通电子件与 3 份 3D 打印塑料，工作量 48，出 1 张废料卡'
    source: '据 AniMiner.cs:340-354'
  - type: 'limit'
    text: '插满 4 张废料卡也只有 20 算力，约 1.5 枚狗狗币/天，是整条矿机线的起步卡；矿机工具提示里的「预计」按算力 × 0.073 现算'
    source: '据 AniMiner.cs:464-467、AniMiner.cs:912-938'
sources:
  - source: '投机客的货架'
    detail: '现金到 6000 后投机客首次到店，三天后再来把矿机、工业卡和废料卡一起摆上柜台，整批按八五折；此后每 14 天来一次，价格改成 15% 加价再加市场供应上浮'
    probability: '每次到店上架 1 张（据 AniSpeculator.cs:249-325、AniSpeculator.cs:332-374）'
  - source: '3D 打印机'
    detail: '用显卡打印芯片在打印机里产出，芯片由退役枪匠到店时摆出'
    probability: '退役枪匠给显卡打印芯片的概率 90%（据 AniMiner.cs:883-891、AniMiner.cs:340-354）'
related:
  - 'ani_gpu_industrial'
  - 'ani_gpu_flagship'
  - 'ani_miner'
  - 'ani_printer_chip_gpu'
notes: '单价 250、占 5×3；算力 5、功耗惩罚无（据 AniMiner.cs:327、AniMiner.cs:88）。'
---
