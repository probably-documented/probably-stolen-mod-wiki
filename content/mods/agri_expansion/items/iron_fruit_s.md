---
item_id: 'iron_fruit_s'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'smelt'
    text: '小铁果×3 在熔炉里炼成金属锭×1;把铁果放进熔炉输入位后,熔炉每轮自动凑一批'
    source: '据 AgriIronSmelting.cs:68-75、据 AgriIronSmelting.cs:125、据 AgriCropRules.cs:79-97'
  - type: 'process'
    text: '炼出的锭纯度比普通铁果低一档;普通对标废金属、大对标矿石、巨大再高一档,熔炉的质量模组会在此基础上加成'
    source: '据 AgriIronQuality.cs:5-20、据 AgriCropHandbook.cs:39(铁果页)'
  - type: 'process'
    text: '熔炉按巨大、大、普通、小的顺序优先凑批,每轮只炼一批;缺电或输出放不下时原料与电量都会保留'
    source: '据 AgriIronBatchSmelting.cs:18-50、据 AgriIronSmelting.cs:125'
sources:
  - source: '铁果植株收获(据 AgriPlants.cs:67-68、据 AgriCropRules.cs:79-97)'
    detail: '铁果种子种出的植株按健康度分档;小档占格 1×1、价格系数 0.5,单价 27'
related:
  - 'iron_fruit'
  - 'iron_fruit_l'
  - 'iron_fruit_xl'
  - 'iron_fruit_seed'
  - 'agri_crop_handbook'
notes: '产出最低的一档:三颗才换一块锭,纯度还低一档,适合把零碎小果凑整(据 AgriIronSmelting.cs:125、据 AgriIronQuality.cs:5-14)。'
---
