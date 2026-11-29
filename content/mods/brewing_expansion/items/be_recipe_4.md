---
item_id: 'be_recipe_4'
mod: 'brewing_expansion'
usage:
  - type: 'learn'
    text: '买下这张纸后, 持有《酿酒手册》时会自动归档成对应章节, 纸本身被收回; 手册不在手上就先当普通书页收着, 等开书时补录'
    source: '据 BrewingManual.cs:68-89,101-128,155-173'
  - type: 'use'
    text: '解锁后是手册里最短的一章: 4 条自配只占 1 页, 没有分页标; 四行依次是 荔枝×2、茉莉花×2、青提×2、珍妮莫罗×2'
    source: '据 BrewingManualRecipes.cs:212-218,90,101-104'
  - type: 'craft'
    text: '四款都是同种果实两颗: 荔枝出荔枝酒、茉莉出夜香浮雪、青提出霜凝青提, 都是 220; 珍妮莫罗的自配洁瓣余息是 180, 比前三种低一档'
    source: '据 BarrelWine.cs:33-35,80,235-253'
  - type: 'limit'
    text: '这张纸只讲单果自配; 同一批远来果实拿去配凡间果在远凡交汇一章, 远来果之间互配在双远合酿一章, 都不在这张纸上'
    source: '据 BrewingManualRecipes.cs:212-238'
sources:
  - source: '四十七的柜台'
    detail: '配方纸是她摊上的商品, 每次补货从全部 8 张里还没拥有、也没收录的纸中随机抽一张, 单价 50; 早期抽到远来档的也不奇怪（据 FormalVisitors.cs:478-510;RemainingItems.cs:102）'
related:
  - 'be_brewing_manual'
  - 'be_lychee_wine'
  - 'be_jasmine_wine'
  - 'be_green_grape_wine'
  - 'be_jieban_yuxi_wine'
  - 'be_recipe_6'
notes: '价格 50, 占 2×2 格; 手册第 4 章, 4 条配方 1 页排完。(据 RemainingItems.cs:102;BrewingManualRecipes.cs:212-218)'
---
