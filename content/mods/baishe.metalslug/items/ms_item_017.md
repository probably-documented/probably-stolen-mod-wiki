---
item_id: 'ms_item_017'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '拖到 S.V 基础物资箱或 S.V 大型军备箱上开锁: 两种箱子都挂工程师锁, 每次开锁消耗一颗; 载具箱认的是黄宝石, 别拿蓝宝石去试'
    source: '据 MsBoxes.cs:82,162;BaiSheMetalSlug.Manual.pages.json:1008'
  - type: 'process'
    text: '也是密码解序器的产物: 把下级勋章(ms_item_033)插进芯片槽并给机器通电, 解完得到蓝宝石; 勋章本身带 100 点进度源'
    source: '据 MsCards.cs:11-21,48;MsItemCatalog.cs:31'
  - type: 'sell'
    text: '单价 800 的奢侈品兼门卡; 商人货架永远不摆宝石, 只能等收奢侈品的托勒密上门'
    source: '据 MsTradePolicy.cs:160-170,280-384'
  - type: 'showcase'
    text: '800 一件就过 145 的陈列判定线, 摆柜能把普通来客定向成托勒密(60% 概率); 钥匙留着开箱更划算'
    source: '据 MsVisits.cs:584-626,649-678'
sources:
  - source: '原版门卡掉落表'
    detail: '以 0.8 权重登记进 accessCardTable, 和原版钥匙卡同一张表, 拾荒与容器都可能开出 (据 MsSupply.cs:50-70,165-183,194-209)'
  - source: '密码解序器'
    detail: '芯片槽放进下级勋章并供电, 解序完成产出蓝宝石; 手册页把这条线画成下级勋章到蓝宝石再到 S.V 两种物资箱 (据 MsCards.cs:15-21,48;BaiSheMetalSlug.Manual.pages.json:948-1000)'
related:
  - 'ms_item_014'
  - 'ms_item_019'
  - 'ms_item_101'
  - 'ms_sv_large'
  - 'ms_item_033'
notes: '价格 800, 占 1×1; 类型 LUXURY_ITEM|ACCESS_CARD|MS, 钥匙判定对应 LOCK_ID_ENG (据 MsBoxes.cs:122)。'
---
