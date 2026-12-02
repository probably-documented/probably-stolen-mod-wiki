---
item_id: 'dwk_snake_oil'
mod: DailyWearWorkshop
title: ''
usage:
  - type: 'use'
    text: '右键使用，每次扣 1 次用量（整瓶 5 次），把神秘额度设为 2 点；额度不会叠加，重复使用只是把它刷新回 2 点'
    source: '据 DailyWearKitchen/MysteryGoods.cs:47、DailyWearKitchen/MysteryGoods.cs:89-111'
  - type: 'craft'
    text: '额度存在时制作初雪或碳酸代乳会翻倍：初雪 1 瓶变 2 瓶并扣 2 点；普通卫生纸换碳酸代乳 2 份变 4 份扣 1 点，厨房卷纸 4 份变 8 份扣 2 点'
    source: '据 DailyWearKitchen/Crafting.cs:362-392、DailyWearKitchen/NewRecipes.cs:104-132、DailyWearKitchen/MysteryRules.cs:5-41'
  - type: 'limit'
    text: '它是违禁品，初始化时带违禁标签；效果只对初雪、碳酸代乳这两类产出有用，对别的买卖没有加成'
    source: '据 DailyWearKitchen/MysteryGoods.cs:58-63、据 README 第 54-55 行'
sources:
  - source: '沈绮罗夜间店铺'
    detail: '夜间开店时有一半概率上架 1 瓶蛇油，和原味香水各自独立判定'
    probability: '每次开店 50%，最多 1 瓶（random.Next(2)==0，据 DailyWearKitchen/QiluoShop.cs:185-188）'
  - source: '无其它进货渠道'
    detail: '日用品商人、丝袜大盗和垃圾场的货单里都没有蛇油，README 也只写了夜间店铺随机出现'
    probability: '夜间店铺之外没有发现生成点（据 DailyWearKitchen/QiluoShop.cs:173-193）'
related:
  - 'dwk_firstsnow'
  - 'dwk_icefire'
  - 'dwk_cutpepper'
  - 'dwk_oil'
notes: '数据里写「重复使用刷新次数」，源码的做法是把 2 点额度重置为 2 而不是累加；一次初雪就把这 2 点用完（据 DailyWearKitchen/MysteryGoods.cs:98、DailyWearKitchen/NewRecipes.cs:104-127）。'
---
