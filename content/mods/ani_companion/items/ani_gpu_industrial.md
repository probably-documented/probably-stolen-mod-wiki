---
item_id: 'ani_gpu_industrial'
mod: 'ani_companion'
usage:
  - type: 'use'
    text: '插进矿机面板的「显卡」槽（只收 GPU_TAG），一张占 5×3，最多同时插 4 张；这一张提供 16 算力，功耗惩罚 -10%（等于让矿机多耗电）'
    source: '据 AniMiner.cs:226-241、AniMiner.cs:302-332'
  - type: 'craft'
    text: '用工业卡打印芯片在 3D 打印机里造：芯片之外再补 6 份普通电子件与 3 份枪械零件，工作量 120，出 1 张工业卡'
    source: '据 AniMiner.cs:356-370'
  - type: 'limit'
    text: '插满 4 张是 64 算力、约 4.7 枚狗狗币/天，功耗 34；比废料卡划算，但离旗舰卡的 160 算力还差一截，是中间档的主力'
    source: '据 AniMiner.cs:469-503、AniMiner.cs:564'
sources:
  - source: '投机客的货架'
    detail: '现金到 6000 后投机客首次到店，三天后再来把矿机、工业卡和废料卡一起摆上柜台，整批按八五折；此后每 14 天来一次，价格改成 15% 加价再加市场供应上浮'
    probability: '每次到店上架 1 张（据 AniSpeculator.cs:249-325、AniSpeculator.cs:332-374）'
  - source: '3D 打印机'
    detail: '用工业卡打印芯片在打印机里产出，芯片由退役枪匠到店时摆出'
    probability: '退役枪匠给工业卡打印芯片的概率 10%（据 AniMiner.cs:883-891、AniMiner.cs:356-370）'
related:
  - 'ani_gpu_scrap'
  - 'ani_gpu_flagship'
  - 'ani_miner'
  - 'ani_printer_chip_gpu2'
  - 'ani_printer_roll_industrial'
notes: '单价 2400、占 5×3；算力 16、功耗惩罚 -10%（据 AniMiner.cs:332、AniMiner.cs:90）。'
---
