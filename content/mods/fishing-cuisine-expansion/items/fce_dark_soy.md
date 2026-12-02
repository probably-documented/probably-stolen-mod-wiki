---
item_id: 'fce_dark_soy'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'craft'
    text: '作为必需辅料参与两道配方：仰望星空煲（独角剑鱼整鱼＋老抽＋料酒＋糖）和星空煎肉（生肉＋繁星果糊＋老抽＋料酒）'
    source: '据 Runtime.cs:233,235'
  - type: 'craft'
    text: '初始 20 次；每做出一次成品（含难吃的饭和鱼盒饭）扣 1 次，剩余次数写回物品说明，扣到 0 时整瓶移除'
    source: '据 CookingService.cs:147-166；Runtime.cs:1514-1518'
  - type: 'limit'
    text: '老抽不算盐：盐度只看普通盐和超级盐，放老抽不会把少盐改成正常盐或多盐；一次最多同时用 3 种不同调料'
    source: '据 CookingIngredientRules.cs:19-22；CookingSelectionRules.cs:8-28'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后上架，进货清单里是 2 瓶.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:73-77,123-128)'
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 瓶；背包满时赠品保留待领.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_cooking_wine'
  - 'fce_light_soy'
  - 'fce_sugar'
  - 'fce_dish_recipe_stew_dark'
  - 'fce_dish_recipe_stew_star'
notes: '价格 40；品类 HOUSEHOLD_GOOD；占 2×3 格；带 FCE_SEASONING 标签，初始 20 次.(据 FishingCuisineExpansion.content.items.json:642-659；Runtime.cs:1514-1518)'
---
