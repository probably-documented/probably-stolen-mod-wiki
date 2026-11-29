---
item_id: 'vce_cartel_pack_reducing_agent'
mod: 'vanilla_chem_ext'
usage:
  - type: 'order'
    text: '加入卡特尔网络并把声望做到 75 解锁「供货网络」, 手机里会出现「卡特尔网络」联系人; 打过去翻到第 2 页第 1 项选「还原剂」下单, 快递员次日上门把整箱货直接放到柜台上; 每下一单要等 3 天冷却。'
    source: '据 CartelSupply.cs:51-62,96,142-176,197-207;CartelNetworkPerks.cs:30-32'
  - type: 'use'
    text: '在物品栏或货架上双击(激活格子)拆箱: 每箱 20 瓶, 瓶子按当前打开的容器、后仓、店内主物品栏、展示台、前柜台的顺序找位置; 某一处放不下就停下, 箱上记剩余瓶数并提示「放不下了, 还有 N 瓶留在箱里」, 拆空后整箱销毁。'
    source: '据 CartelPack.cs:15-18,29-44,97-155;zh.csv:367-368'
  - type: 'process'
    text: '这箱还原剂用于核废料后处理: 容器里同时有溶解钚、还原剂和乙酸乙酯时, 每 1 微升钚要配 10 微升还原剂, 乙酸乙酯与裂变产物按 2:1 配比, 才能把钚萃进萃取相。'
    source: '据 Extraction.cs:5-35'
sources:
  - source: '卡特尔网络 · 供货网络'
    detail: '声望 75 解锁的「供货网络」福利把「卡特尔网络」加进手机; 菜单每页 2 项, 还原剂是第 2 页第 1 项; 快递员次日把整箱放上柜台, 冷却 3 天。(据 CartelSupply.cs:14,18,136-176,210-221,223-253;CartelNetworkPerks.cs:30-32,68)'
  - source: '展示台'
    detail: '展示台把 6 种整箱一起陈列, 不用下单也能看货。(据 ShowcaseKit.cs:408-421)'
related:
  - 'vce_cartel_pack_lipobond_agent'
  - 'vce_cartel_pack_n_solution'
  - 'nc.reprocessing_notes'
  - 'nc.pu_ampoule'
  - 'vce.advanced_chem_guide'
notes: '价格 500,CHEMICAL_SUPPLIES 品类, 占地 4x6;箱内剩余记在 VCE_CARTEL_PACK_LEFT_INT, 拆到 0 整箱销毁;每箱 20 瓶。(据 CartelPack.cs:7-13,29-44,55,106-150)'
---
