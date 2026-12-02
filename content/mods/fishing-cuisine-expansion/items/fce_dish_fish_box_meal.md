---
item_id: 'fce_dish_fish_box_meal'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'order'
    text: '配方命中但主材不是首选时产出；成品仍保留 FCE_DISH_RECIPE，可以作为对应菜交给点了这道菜的食客，双菜订单也认'
    source: '据 CookingService.cs:72-74,111-117；OrderService.cs:422-435'
  - type: 'learn'
    text: '第一次用非首选主材命中配方也算发现该配方，提示“发现新配方……做成鱼盒饭”；但不会确认首选主材，想拿高分仍要换回首选鱼种'
    source: '据 CookingService.cs:181-184'
  - type: 'eat'
    text: '是食物，热量按本次投入的全部材料累加；说明开头固定提示主材可能不对，后面接评分、份量、食材价值和 kcal'
    source: '据 Runtime.cs:1506-1512,1600-1615；CookingService.cs:84,102,110-113'
sources:
  - source: '料理台'
    detail: '做法与辅料匹配某道配方、但主材不是该配方首选时产出鱼盒饭，评分按配方目标分扣主材罚分再加适性、份量修正.(据 CookingService.cs:72-81；CookingOutcomeCore.cs:9-23；CookingScoringRules.cs:74-87)'
related:
  - 'fce_dish_bad_meal'
  - 'fce_fishing_kitchen'
  - 'fce_dish_recipe_grill_plain'
  - 'fce_cookware_grill'
notes: '价格 1（模板价）；无品类；占 3×2 格；unitValue＝食材价值×0.7×(1＋评分/100)，四舍五入且至少 1.(据 FishingCuisineExpansion.content.items.json:248-257；CookingOutcomeCore.cs:22)'
---
