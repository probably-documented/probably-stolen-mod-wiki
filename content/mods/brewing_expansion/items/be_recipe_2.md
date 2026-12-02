---
item_id: 'be_recipe_2'
mod: 'brewing_expansion'
usage:
  - type: 'learn'
    text: '买下并持有《酿酒手册》时自动收录, 手册第 2 章凡间单酿从灰条解锁, 9 条单果配方都能翻'
    source: '据 BrewingManual.cs:68-89,240-250;BrewingManualRecipes.cs:183-194'
  - type: 'process'
    text: '9 条都是同种凡间果实×2: 辣椒、水稻、小麦、苦艾草、花椒、柠檬、黄葡萄、甘蔗、黄瓜各酿成对应酒, 两颗不分先后; 产物都在 115 一档'
    source: '据 BrewingManualRecipes.cs:183-194;BarrelWine.cs:24-32'
  - type: 'limit'
    text: '纸不锁酿造: 没买纸也能按两颗同种果实直接酿出来, 买纸只是让手册里翻得到'
    source: '据 BrewingManual.cs:59-66;BarrelWine.cs:213-254'
  - type: 'limit'
    text: '这一章只管单果; 两种凡间果实混放会落到第 3 章凡间双穗的 14 条里, 别在这一章找'
    source: '据 BrewingManualRecipes.cs:195-211'
sources:
  - source: '四十七的配方纸'
    detail: '她每次来店会随机上架一张自己还没有、手册里也没收录的配方纸, 单价 50; 没有手册就只是一张纸, 有手册才会自动归档（据 FormalVisitors.cs:478-492;RemainingItems.cs:100）'
    probability: '有缺章时每天一张'
related:
  - 'be_recipe_1'
  - 'be_recipe_3'
  - 'be_brewing_manual'
  - 'be_chili_wine'
  - 'be_rice_wine'
  - 'be_wheat_wine'
notes: '价格 50, 占 2×2 格; 类型 DOCUMENT; 第 2 章 9 条, 之后的凡间双穗是 14 条。(据 RemainingItems.cs:100;BrewingManualRecipes.cs:183-211)'
---
