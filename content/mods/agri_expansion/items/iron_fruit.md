---
item_id: 'iron_fruit'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'smelt'
    text: '铁果×3 在熔炉里炼成金属锭×2;把铁果放进熔炉输入位后,熔炉每轮自动凑一批'
    source: '据 AgriIronSmelting.cs:68-75、据 AgriIronSmelting.cs:125、据 AgriCropRules.cs:79-97'
  - type: 'process'
    text: '基础纯度与废金属相当;大铁果对标矿石、巨大再高一档,质量模组仍会加成'
    source: '据 AgriIronQuality.cs:5-20、据 AgriCropHandbook.cs:39(铁果页)'
  - type: 'process'
    text: '熔炉按巨大、大、普通、小的顺序优先凑批,每轮只炼一批;缺电或输出放不下时原料与电量都会保留'
    source: '据 AgriIronBatchSmelting.cs:18-50、据 AgriIronSmelting.cs:125'
sources:
  - source: '铁果植株收获(据 AgriPlants.cs:67-68、据 AgriCropRules.cs:79-97)'
    detail: '铁果种子种出的植株按健康度分档;普通档占格 1×2、价格系数 1,单价 55'
related:
  - 'iron_fruit_s'
  - 'iron_fruit_l'
  - 'iron_fruit_xl'
  - 'iron_fruit_seed'
  - 'agri_crop_handbook'
notes: '「致密铁」基因让铁果能作为熔炉原料,铁果种子自带该基因Ⅰ级(据 AgriTraits.cs:44、据 AgriPlants.cs:45-49)。'
---
