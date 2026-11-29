---
item_id: 'fce_cuisine_manual'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'use'
    text: '拿在手里左右翻页、上下切换分类；目录页列出基础规范、厨具与火候、鱼类特性、林冠食材、七种做法和未发现配方等分类及页数'
    source: '据 ManualSession.cs:211-249,391-400'
  - type: 'use'
    text: '也可以放进料理台右侧的手册区，在料理台页面里直接查；该槽只收 FCE_CUISINE_NOTE 物品和教程纸'
    source: '据 Runtime.cs:1073,1217'
  - type: 'learn'
    text: '配方页只列已解锁配方，按做法分页并注明类型、首选主材、操作与调料；没解锁的被收进未发现配方分类，每道只给一句做法线索'
    source: '据 ManualSession.cs:251-340'
sources:
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 本；背包满时赠品保留待领.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_chef_cookbook'
  - 'fce_cuisine_certificate'
  - 'fce_fishing_kitchen'
  - 'fce_dish_recipe_pan_jade'
notes: '价格 80；品类 DOCUMENT；Width/Height 为 0，沿用原版教程纸外形；带 FCE_CUISINE_NOTE 标签，所以能进料理台手册槽.(据 FishingCuisineExpansion.content.items.json:92-108；ManualSession.cs:121-131；Runtime.cs:1073)'
---
