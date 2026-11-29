---
item_id: 'fce_cookware_pot'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'craft'
    text: '装进料理台的厨具区：小火炖煮、中火清蒸、大火白灼；调料区一旦有鱼油，煮锅不出任何做法'
    source: '据 CookingMethodRules.cs:19-28'
  - type: 'craft'
    text: '三种做法各有菜例：清炖鱼汤（光鱼＋料酒）、仰望星空煲（独角剑鱼＋老抽＋料酒＋糖）、清蒸鱼（大黄鱼＋料酒＋酱油）、一尾清汤（小黄鱼，无必需辅料）'
    source: '据 Runtime.cs:230,232,233,238'
  - type: 'limit'
    text: '厨具区只能装一件锅或烤架，同时装多件会判无效；热菜每次还要电池至少 5 点可用能量，煮锅本身不消耗'
    source: '据 CookingMethodRules.cs:7-18；Runtime.cs:1010,1213；CookingService.cs:60-68'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后上架，进货清单里是 1 件.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:66-78,123-128)'
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 件.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_fishing_kitchen'
  - 'fce_cookware_pan'
  - 'fce_cookware_grill'
  - 'fce_dish_recipe_boil_clear'
  - 'fce_dish_recipe_stew_dark'
notes: '价格 35；品类 MODULE；占 2×2 格；带 FCE_COOKWARE 标签，只能由本人拥有时放入.(据 FishingCuisineExpansion.content.items.json:38-55；Runtime.cs:455-487,1213)'
---
