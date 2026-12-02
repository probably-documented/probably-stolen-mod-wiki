---
item_id: 'ani_gpu_flagship'
mod: 'ani_companion'
usage:
  - type: 'use'
    text: '插进矿机面板的「显卡」槽（只收 GPU_TAG），一张占 5×3，最多同时插 4 张；这一张提供 40 算力，功耗惩罚 -20%'
    source: '据 AniMiner.cs:226-241、AniMiner.cs:302-338'
  - type: 'limit'
    text: '没有打印芯片配方：mod 只注册了废料卡与工业卡两张芯片，旗舰卡只能等走私客带货，想凑 4 张得等他多来几次'
    source: '据 AniMiner.cs:136-158、AniSpeculator.cs:108-135'
  - type: 'process'
    text: '插满 4 张是 160 算力、约 11.7 枚狗狗币/天，功耗 43，已经贴到每晚 12 枚的产出上限；再多堆算力也只会更快撞上限'
    source: '据 AniMiner.cs:564-605、AniMiner.cs:62'
sources:
  - source: '高科技走私客'
    detail: '矿机线解锁并且已买下店铺产权后，高科技走私客到店时会往货架上摆一张旗舰卡；单价 6000，不进投机客的常规货单'
    probability: '每次符合条件的到店摆 1 张（据 AniSpeculator.cs:108-135）'
related:
  - 'ani_gpu_industrial'
  - 'ani_gpu_scrap'
  - 'ani_miner'
notes: '单价 6000、占 5×3；算力 40、功耗惩罚 -20%（据 AniMiner.cs:337、AniMiner.cs:92）。'
---
