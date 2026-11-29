---
item_id: 'vce_cartel_pack_n_solution'
mod: 'vanilla_chem_ext'
usage:
  - type: 'order'
    text: '加入卡特尔网络并把声望做到 75 解锁「供货网络」, 手机里会出现「卡特尔网络」联系人; 打过去翻到第 3 页第 2 项选「N-羟甲基碱」下单, 快递员次日上门把整箱货直接放到柜台上; 每下一单要等 3 天冷却。'
    source: '据 CartelSupply.cs:51-62,96,142-176,197-207;CartelNetworkPerks.cs:30-32'
  - type: 'use'
    text: '在物品栏或货架上双击(激活格子)拆箱: 每箱 20 瓶, 瓶子按当前打开的容器、后仓、店内主物品栏、展示台、前柜台的顺序找位置; 某一处放不下就停下, 箱上记剩余瓶数并提示「放不下了, 还有 N 瓶留在箱里」, 拆空后整箱销毁。'
    source: '据 CartelPack.cs:15-18,29-44,97-155;zh.csv:367-368'
  - type: 'process'
    text: '这箱是芬太前体 N-羟甲基碱, 由 CreateFantaPrecusorBottle 装瓶, 游戏里的液体 id 是 methylol, 显示名取 liquid_n_methylol_base; 本 mod 源码里没有消耗它的配方, 只在供货菜单第 3 页第 2 项出售。'
    source: '据 CartelSupply.cs:18,219;Polarity.cs:34;VanillaTextRepair.cs:35'
sources:
  - source: '卡特尔网络 · 供货网络'
    detail: '声望 75 解锁的「供货网络」福利把「卡特尔网络」加进手机; 菜单每页 2 项, N-羟甲基碱是第 3 页第 2 项, 也是菜单最后一项; 快递员次日把整箱放上柜台, 冷却 3 天。(据 CartelSupply.cs:14,18,136-176,210-221,223-253;CartelNetworkPerks.cs:30-32,68)'
  - source: '展示台'
    detail: '展示台把 6 种整箱一起陈列, 不用下单也能看货。(据 ShowcaseKit.cs:408-421)'
related:
  - 'vce_cartel_pack_lipobond_agent'
  - 'vce_cartel_pack_reducing_agent'
  - 'vce.cartel_note'
  - 'vce.advanced_chem_guide'
notes: '价格 500,CHEMICAL_SUPPLIES 品类, 占地 4x6;箱内剩余记在 VCE_CARTEL_PACK_LEFT_INT, 拆到 0 整箱销毁;每箱 20 瓶。(据 CartelPack.cs:7-13,29-44,55,106-150)'
---
