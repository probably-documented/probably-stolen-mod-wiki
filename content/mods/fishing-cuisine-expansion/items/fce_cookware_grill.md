---
item_id: 'fce_cookware_grill'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'craft'
    text: '装进料理台的厨具区，中火或大火出碳烤；小火和无火都不出做法，鱼油放不放都不改变烧烤架的判定'
    source: '据 CookingMethodRules.cs:41-43'
  - type: 'craft'
    text: '碳烤菜例：把把鱼（沙丁鱼＋酱油＋料酒）、烈椒烤鱼（火山鱼＋火爆辣椒）、盛大蟹幕（帝王赤甲蟹＋鱼油＋火爆辣椒＋料酒）'
    source: '据 Runtime.cs:229,240,241'
  - type: 'limit'
    text: '厨具区只能装一件锅或烤架，同时装多件会判无效；热菜每次还要电池至少 5 点可用能量，烤架本身不消耗'
    source: '据 CookingMethodRules.cs:7-18；Runtime.cs:1010,1213；CookingService.cs:60-68'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后上架，进货清单里是 1 件.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:66-78,123-128)'
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 件.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_fishing_kitchen'
  - 'fce_cookware_pan'
  - 'fce_cookware_pot'
  - 'fce_dish_recipe_grill_plain'
notes: '价格 35；品类 MODULE；占 3×2 格；带 FCE_COOKWARE 标签，只能由本人拥有时放入.(据 FishingCuisineExpansion.content.items.json:56-72；Runtime.cs:455-487,1213)'
---
