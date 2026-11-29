---
item_id: 'fce_chef_cookbook'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'use'
    text: '拿在手里打开，左右翻页（方向键或页面箭头）；正文按做法分组，每道列【菜名】主材与辅料，标题带当前页码'
    source: '据 ManualSession.cs:143-208,402-405'
  - type: 'learn'
    text: '二十六道配方全部列出，不按是否已解锁筛选；料理手册只收已发现配方，未发现的只给线索，两者互补'
    source: '据 ManualSession.cs:143-208,251-299'
  - type: 'limit'
    text: '必须自己买下才能读；未拥有时打开只提示“购买厨师菜谱后才能阅读”并退回'
    source: '据 ManualSession.cs:407-426'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后出现在威利的渔具铺货架，进货清单里是 1 本；还没开通时不上架.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:66-78,123-128)'
related:
  - 'fce_cuisine_manual'
  - 'fce_fishing_kitchen'
  - 'fce_dish_recipe_pan_jade'
  - 'fce_dish_recipe_stew_dark'
notes: '价格 2000；品类 DOCUMENT；Width/Height 为 0，没有自己的格子尺寸，沿用原版教程纸的外形与图标.(据 FishingCuisineExpansion.content.items.json:111-126；Runtime.cs:1475-1496)'
---
