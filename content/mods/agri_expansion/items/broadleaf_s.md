---
item_id: 'broadleaf_s'
mod: agri_expansion
title: ''
usage:
  - type: 'cook'
    text: '料理机的菜类原料:阔叶炒菇、家常三蔬、青菜肉饭、脆瓜鱼片、田园烩菜、脆瓜谷物卷、四蔬焖锅、双鲜烩饭这 8 道料理都要用阔叶菜'
    source: '据 AgriCookingRules.cs:17,25,28,31,33-34,36,39'
  - type: 'pack'
    text: '食品打包台把它算菜类原料,素菜、肉菜、鱼菜、什锦餐包都能投入;每类原料至少凑 6 格,成品价值按 1.1/1.3/1.5 倍计,基础价值超过 500 记为奢侈品'
    source: '据 AgriFoodItems.cs:51-82;AgriFoodRules.cs:46-90,141-148;FoodPackingPlan.cs:23'
  - type: 'drink'
    text: '与脆节瓜、荧光莓分别取汁,兑水混匀后装袋,做成田园青饮'
    source: '据 AgriDrinkRules.cs:21'
  - type: 'scent'
    text: '香水线里只能做成阔叶菜粉末或精华,不适合做油膏;干燥机、润化机、萃取机按小/普通/大/巨大分别计 5/10/20/30 点,同一品种凑够 100 点出一份'
    source: '据 AgriPerfumeCatalog.cs:9-10;AgriCropHandbook.cs:40;AgriPerfumeManualText.cs:40'
sources:
  - source: '种植收获'
    detail: '用阔叶菜种子在水培槽种出,生长进度 20、单轮产量 5、耗水 65、养分 120(范围 100)、矿物质 28;收获时按植株健康度分出小、普通、大、巨大四档(据 AgriNextCatalog.cs:13-31,355-364;AgriNextItems.cs:35-88)'
  - source: '种子来源'
    detail: '阔叶菜种子在退休农夫解锁水培后进入直售货单,也会出现在埃诺莉的来访货单里;水培掉落表没有收录它(据 AgriNextItems.cs:114-124;AgriEleanorStockRules.cs:10-15;LootTables/agri_seeds.json)'
related:
  - 'broadleaf_seed'
  - 'broadleaf'
  - 'broadleaf_l'
  - 'broadleaf_xl'
  - 'agri_dish_leaf_mushroom'
  - 'agri_food_meal_vegetable'
  - 'agri_scent_broadleaf_powder'
notes: '小型规格:价格系数 0.5,价格 9,占 1×1 格,热量 45,料理品质系数 0.5,香水计 5 点。初始基因可食用Ⅰ、快速生长Ⅰ、强健Ⅰ、营养贫乏Ⅰ。'
---
