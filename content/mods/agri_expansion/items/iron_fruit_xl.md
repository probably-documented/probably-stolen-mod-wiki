---
item_id: 'iron_fruit_xl'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'smelt'
    text: '巨大铁果×1 在熔炉里炼成金属锭×2;把铁果放进熔炉输入位后,熔炉每轮自动凑一批'
    source: '据 AgriIronSmelting.cs:68-75、据 AgriIronSmelting.cs:125、据 AgriCropRules.cs:79-97'
  - type: 'process'
    text: '炼出的锭基础纯度比金属矿石再高一档;质量模组仍会加成'
    source: '据 AgriIronQuality.cs:5-20、据 AgriCropHandbook.cs:39(铁果页)'
  - type: 'fuse'
    text: '把满溢的磁流花拖到巨大铁果上,不用熔炉和电就能直接得到 1 块金属锭,花与铁果都消耗'
    source: '据 AgriNextEffects.cs:207-234、据 AgriCropHandbook.cs:39(铁果页)'
  - type: 'process'
    text: '熔炉按巨大、大、普通、小的顺序优先凑批,每轮只炼一批;缺电或输出放不下时原料与电量都会保留'
    source: '据 AgriIronBatchSmelting.cs:18-50、据 AgriIronSmelting.cs:125'
sources:
  - source: '铁果植株收获(据 AgriPlants.cs:67-68、据 AgriCropRules.cs:79-97)'
    detail: '铁果种子种出的植株按健康度分档;巨大档占格 3×3、价格系数 2,单价 110'
related:
  - 'iron_fruit'
  - 'iron_fruit_s'
  - 'iron_fruit_l'
  - 'iron_fruit_seed'
  - 'magnet_flower_full'
notes: '一颗就能进熔炉,是四档里最省原料的;占格 3×3,存放前先留空间(据 AgriCropRules.cs:38-44、据 AgriIronSmelting.cs:125)。'
---
