---
item_id: 'ms_item_019'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '拖到 S.V.W 蛞蝓载具箱上开锁: 箱子挂补给锁, 每次开锁消耗一颗; 开完里面固定是 2 台载具, 型号按幸运掷档位'
    source: '据 MsBoxes.cs:84,162,317-374;BaiSheMetalSlug.Manual.pages.json:1008'
  - type: 'process'
    text: '也是密码解序器的产物: 把上级勋章(ms_item_032)插进芯片槽并通电, 解完得到黄宝石; 这是上级勋章在游戏里唯一的下游'
    source: '据 MsCards.cs:15-21,48;MsItemCatalog.cs:30'
  - type: 'sell'
    text: '单价 800 的奢侈品兼门卡; 商人货架不摆宝石, 要出手只能等托勒密上门'
    source: '据 MsTradePolicy.cs:160-170,280-384'
  - type: 'showcase'
    text: '800 一件就过 145 线, 摆柜能把普通来客定向成托勒密(60% 概率); 载具箱还没开就先别摆'
    source: '据 MsVisits.cs:584-626,649-678'
sources:
  - source: '原版门卡掉落表'
    detail: '以 0.8 权重登记进 accessCardTable, 和原版钥匙卡同一张表, 拾荒与容器都可能开出 (据 MsSupply.cs:50-70,165-183,194-209)'
  - source: '密码解序器'
    detail: '芯片槽放进上级勋章并供电, 解序完成产出黄宝石; 手册页把这条线画成上级勋章到黄宝石再到 S.V.W 载具箱 (据 MsCards.cs:15-21,48;BaiSheMetalSlug.Manual.pages.json:820,900-950)'
related:
  - 'ms_item_014'
  - 'ms_item_017'
  - 'ms_item_102'
  - 'ms_item_032'
  - 'ms_item_033'
notes: '价格 800, 占 1×1; 类型 LUXURY_ITEM|ACCESS_CARD|MS, 钥匙判定对应 LOCK_ID_SUP (据 MsBoxes.cs:84,122)。'
---
