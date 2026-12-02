---
item_id: 'fce_vinegar'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'craft'
    text: '作为必需调料参与六道配方：酱淋鱼片、落红、代糖亮汁鱼排、油封脆鱼、清鲜鱼生、大裂口；放调料区，配方里多用来配酸甜口或给炸物解腻'
    source: '据 Runtime.cs:224,226,231,237,246,247'
  - type: 'craft'
    text: '初始 20 次；每成功出一次菜扣 1 次（含难吃的饭和鱼盒饭），剩余次数写回物品说明，扣到 0 时整瓶移除'
    source: '据 CookingService.cs:147-166；Runtime.cs:1514-1518'
  - type: 'limit'
    text: '白醋不算盐也不算辣，盐度辣度只看普通盐、超级盐、普通辣椒和火爆辣椒；一次最多同时用 3 种不同调料，超了整锅不成立'
    source: '据 CookingIngredientRules.cs:19-22；CookingSelectionRules.cs:17-22'
  - type: 'craft'
    text: '落红与代糖亮汁鱼排都靠它压甜味，油封脆鱼用它解炸物的腻；前两道配方同时还要糖，三瓶调料的位置要提前算好'
    source: '据 Runtime.cs:226,237,246'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后上架，进货清单里是 2 瓶.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:73,123-128)'
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 瓶；背包满时赠品保留待领.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_light_soy'
  - 'fce_sugar'
  - 'fce_cooking_wine'
  - 'fce_dish_recipe_steam_fallen_red'
  - 'fce_dish_recipe_fry_oilpacked'
notes: '价格 40；品类 HOUSEHOLD_GOOD；占 1×4 格；带 FCE_SEASONING 标签，初始 20 次.(据 FishingCuisineExpansion.content.items.json:605-623；Runtime.cs:1514-1518)'
---
