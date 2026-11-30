---
item_id: 'ani_miner'
mod: 'ani_companion'
usage:
  - type: 'process'
    text: '摆进店里接上供电，或往电池槽放一块够当天功耗的电池；显卡槽最多插 4 张 GPU_TAG 卡，每晚关店时结算一次，把产出的狗狗币放进 9×6 的产出槽'
    source: '据 AniMiner.cs:160-224、AniMiner.cs:510-553'
  - type: 'process'
    text: '总算力是所有卡算力之和，再乘模组提供的性能加成（只取 0% 到 50%）；功耗以 24 为基准，按「模组功耗加成减去显卡惩罚」后的净值缩放，最后夹在 12 到 44 之间；一张卡都没有时算力和功耗都是 0'
    source: '据 AniMiner.cs:469-503'
  - type: 'use'
    text: '右下角模组舱只收通用模组（MODULE_TYPE_UNIVERSAL）与矿机模组（MODULE_TYPE_MINER），装拆都会重算算力和功耗'
    source: '据 AniMiner.cs:207-215、AniMiner.cs:243-265'
  - type: 'limit'
    text: '产出槽只收虚拟货币，放满或没电就保持待机，进度不丢；每晚最多出 12 枚，进度本身最多存 12000'
    source: '据 AniMiner.cs:217、AniMiner.cs:548-553、AniMiner.cs:56-74'
sources:
  - source: '投机客的货架'
    detail: '现金到 6000 后投机客首次到店，只寒暄并约好三天后再来，到店当场就把矿机线标记为解锁；第二次到店才把矿机、工业卡和废料卡摆上柜台，整批八五折'
    probability: '每次到店上架 1 台（据 AniSpeculator.cs:137-186、AniSpeculator.cs:249-325）'
related:
  - 'ani_dogecoin'
  - 'ani_gpu_scrap'
  - 'ani_gpu_industrial'
  - 'ani_gpu_flagship'
notes: '单价 1000、占 3×3；基础功耗 24（结算时按模组与显卡修正，夹在 12 到 44），日产上限 12 枚、进度上限 12000（据 AniMiner.cs:56-74、AniMiner.cs:86、AniMiner.cs:182-197）。'
---
