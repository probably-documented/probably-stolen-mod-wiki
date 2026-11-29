---
item_id: 'fce_cookware_pan'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'craft'
    text: '装进料理台的厨具区：中火且调料区没有鱼油时出煎制；大火且调料区有鱼油时出油炸；其它火候或鱼油组合都不出做法'
    source: '据 CookingMethodRules.cs:29-39'
  - type: 'craft'
    text: '煎制菜例：翠玉龙飨（无支祁整鱼＋料酒＋酱油＋糖）、大裂口（鲨鱼头＋料酒＋白醋＋糖）；油炸菜例：金酥鱼片（大黄鱼鱼肉＋鱼油＋料酒）'
    source: '据 Runtime.cs:224,225,245'
  - type: 'limit'
    text: '厨具区只能装一件锅或烤架，同时装多件会判无效；热菜每次还要电池至少 5 点可用能量，煎锅本身不消耗'
    source: '据 CookingMethodRules.cs:7-18；Runtime.cs:1010,1213；CookingService.cs:60-68'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后上架，进货清单里是 1 件.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:66-78,123-128)'
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 件.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_fishing_kitchen'
  - 'fce_cookware_pot'
  - 'fce_cookware_grill'
  - 'fce_dish_recipe_pan_jade'
notes: '价格 35；品类 MODULE；占 2×2 格；带 FCE_COOKWARE 标签，只能由本人拥有时放入.(据 FishingCuisineExpansion.content.items.json:20-36；Runtime.cs:455-487,1213)'
---
