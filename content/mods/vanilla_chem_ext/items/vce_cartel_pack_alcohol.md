---
item_id: 'vce_cartel_pack_alcohol'
mod: 'vanilla_chem_ext'
usage:
  - type: 'order'
    text: '加入卡特尔网络并把声望做到 75 解锁「供货网络」, 手机里会出现「卡特尔网络」联系人; 打过去翻到第 3 页第 1 项选「酒精」下单, 快递员次日上门把整箱货直接放到柜台上; 每下一单要等 3 天冷却。'
    source: '据 CartelSupply.cs:51-62,96,142-176,197-207;CartelNetworkPerks.cs:30-32'
  - type: 'use'
    text: '在物品栏或货架上双击(激活格子)拆箱: 每箱 20 瓶, 瓶子按当前打开的容器、后仓、店内主物品栏、展示台、前柜台的顺序找位置; 某一处放不下就停下, 箱上记剩余瓶数并提示「放不下了, 还有 N 瓶留在箱里」, 拆空后整箱销毁。'
    source: '据 CartelPack.cs:15-18,29-44,97-155;zh.csv:367-368'
  - type: 'process'
    text: '这箱是萃取用的酒精, 箱里装的是小瓶酒精(CreateMiniAlcoholBottle): 每份辣椒素要 4 倍体积酒精、50-78°C 转化成辣酯; 制炸药时也能在加热板把咖啡渣转成咖啡因; 还能当液相色谱的溶剂。'
    source: '据 CartelSupply.cs:218;Lantern.cs:70-78,420-444;FlavorChemistry.cs:217-229;Hplc.cs:94'
sources:
  - source: '卡特尔网络 · 供货网络'
    detail: '声望 75 解锁的「供货网络」福利把「卡特尔网络」加进手机; 菜单每页 2 项, 酒精是第 3 页第 1 项, 箱内是 20 瓶小瓶酒精; 快递员次日把整箱放上柜台, 冷却 3 天。(据 CartelSupply.cs:14,18,136-176,210-221,223-253;CartelNetworkPerks.cs:30-32,68)'
  - source: '展示台'
    detail: '展示台把 6 种整箱一起陈列, 不用下单也能看货。(据 ShowcaseKit.cs:408-421)'
related:
  - 'vce_chili'
  - 'vce_incapacitant_vial'
  - 'vce.lantern_notes'
  - 'vce.advanced_chem_guide'
notes: '价格 250,CHEMICAL_SUPPLIES 品类, 占地 4x6;箱内剩余记在 VCE_CARTEL_PACK_LEFT_INT, 拆到 0 整箱销毁;每箱 20 瓶小瓶酒精。(据 CartelPack.cs:7-13,29-44,55,106-150;CartelSupply.cs:218)'
---
