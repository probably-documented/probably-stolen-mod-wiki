---
item_id: 'ms_item_014'
mod: 'baishe.metalslug'
usage:
  - type: 'drag-target'
    text: '拖到上锁的军备箱上开锁: 手册写明红宝石能开 S.V 基础物资箱, S.V.W 蛞蝓载具箱, S.V 大型军备箱三种, 每次开锁消耗一颗; 另外两色宝石各只能开其中一部分'
    source: '据 BaiSheMetalSlug.Manual.pages.json:1008-1030;MsBoxes.cs:82-84,158-164'
  - type: 'use'
    text: '等价于原版指挥钥匙卡: 生成宝石时把指挥钥匙卡的选择, 判定与开锁函数整套复制过来, 所以挂指挥锁的容器也认它, 不只是本 mod 的三个箱子'
    source: '据 MsNativeKey.cs:10-37;MsBoxes.cs:103-124'
  - type: 'sell'
    text: '单价 1200 的奢侈品兼门卡; 商人货架永远不摆宝石, 要出手得等收奢侈品的托勒密上门'
    source: '据 MsTradePolicy.cs:160-170,280-384'
  - type: 'showcase'
    text: '一件 1200 就过 145 的陈列判定线, 摆进展示柜能把普通来客定向成托勒密(60% 概率); 箱子还没开就别把它摆出去'
    source: '据 MsVisits.cs:500-530,584-626,649-678'
sources:
  - source: '原版门卡掉落表'
    detail: '以 0.8 权重登记进 accessCardTable, 和原版钥匙卡同一张表; 手册也写三色宝石会出现在门卡类战利品里 (据 MsSupply.cs:50-70,165-183,194-209;BaiSheMetalSlug.Manual.pages.json:1028)'
related:
  - 'ms_item_017'
  - 'ms_item_019'
  - 'ms_item_101'
  - 'ms_item_102'
  - 'ms_sv_large'
notes: '价格 1200, 三色宝石里最贵, 占 1×1; 三种自产箱挂的锁其实是工程师(101 与大型)和补给(102), 红宝石能开它们的说法只在手册页, 源码只证明它等同指挥钥匙卡 (据 MsBoxes.cs:82-84,158-164;据 MsNativeKey.cs:19-21)。'
---
