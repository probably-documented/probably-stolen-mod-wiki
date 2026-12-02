---
item_id: 'fce_dish_bad_meal'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'order'
    text: '可以端给订单食客，但评价被强制 1 星并记一条“这道菜太难吃了”，报酬按 1 星倍率 0.1 结算'
    source: '据 OrderService.cs:435,439-446'
  - type: 'eat'
    text: '是食物，热量按本次投入的全部材料累加；说明会列出主材、做法、调味、份量、评分、食材价值和 kcal'
    source: '据 Runtime.cs:1506-1512；CookingService.cs:84,102,110'
  - type: 'limit'
    text: '没有命中任何配方，FCE_DISH_RECIPE 留空：它不能充当双菜订单里的指定菜式，也不会推进任何配方解锁'
    source: '据 CookingService.cs:73-74,91,117,181'
sources:
  - source: '料理台'
    detail: '在料理台按食材、调料、厨具与火力制作时，输入没有命中任何配方就产出难吃的饭；评分固定 15，unitValue 按食材价值的一半重算.(据 CookingService.cs:44-55,70-79,91；CookingOutcomeCore.cs:9-23)'
related:
  - 'fce_dish_fish_box_meal'
  - 'fce_fishing_kitchen'
  - 'fce_dish_recipe_boil_clear'
  - 'fce_cookware_pot'
notes: '价格 1（模板价）；无品类；占 2×2 格；评分固定 15，实际 unitValue 与热量在出餐时写入.(据 FishingCuisineExpansion.content.items.json:231-240；CookingOutcomeCore.cs:9-23)'
---
