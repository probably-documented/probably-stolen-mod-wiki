---
item_id: 'ani_printer_roll_industrial'
mod: 'ani_companion'
usage:
  - type: 'use'
    text: '插进矿机面板的「显卡」槽（只收 GPU_TAG），一张占 5×3，最多同时插 4 张；这一张提供 16 算力，功耗惩罚 -10%（等于让矿机多耗电）'
    source: '据 AniMiner.cs:226-241、AniMiner.cs:302-332'
  - type: 'craft'
    text: '用工业卡打印芯片在 3D 打印机里造：芯片之外再补 6 份普通电子件与 3 份枪械零件，工作量 120，出 1 张工业卡'
    source: '据 AniMiner.cs:356-370、AniMiner.cs:108-114'
  - type: 'mod'
    text: '这个 id 与 ani_gpu_industrial 共用同一个工厂：BuildRollIndustrial 只是直接返回 BuildGpuIndustrial 的产物，所以注册进来的是同一张工业卡，没有单独的配方或上架渠道走这个 id'
    source: '据 AniMiner.cs:106、AniMiner.cs:150、AniMiner.cs:372-375、AniMiner.cs:331-333'
sources:
  - source: '投机客的货架'
    detail: '货架按 ani_gpu_industrial 这个 id 上架（同一张卡）；现金到 6000 后投机客首次到店只寒暄并约好三天后再来，第二次到店把矿机、工业卡、废料卡摆上柜台，整批八五折，此后每 14 天来一次并改成 15% 加价再叠市场供应上浮'
    probability: '每次到店上架 1 张（据 AniSpeculator.cs:249-325、AniSpeculator.cs:332-337）'
  - source: '3D 打印机'
    detail: '用工业卡打印芯片在打印机里产出；芯片由退役枪匠到店时摆出，退役枪匠给工业卡打印芯片而不是显卡打印芯片的概率是 10%'
    probability: '退役枪匠给工业卡打印芯片的概率 10%（据 AniMiner.cs:883-891、AniMiner.cs:356-370）'
related:
  - 'ani_gpu_industrial'
  - 'ani_printer_chip_gpu2'
  - 'ani_gpu_scrap'
  - 'ani_miner'
  - 'ani_gpu_flagship'
notes: '单价 2400、占 5×3、算力 16、功耗惩罚 -10%（据 AniMiner.cs:332、AniMiner.cs:321、AniMiner.cs:90）；注册表里与 ani_gpu_industrial 同名同物，mod 自己的注册日志清单也没有列它（据 AniMiner.cs:150-152）。'
---
