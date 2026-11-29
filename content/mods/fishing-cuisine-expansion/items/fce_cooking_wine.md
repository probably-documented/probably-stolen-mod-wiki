---
item_id: 'fce_cooking_wine'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'craft'
    text: '放进料理台的调料区，作为必需辅料参与配方匹配：大裂口、翠玉龙飨、清炖鱼汤、仰望星空煲、清蒸鱼、把把鱼、金酥鱼片等都以料酒为必需项'
    source: '据 Runtime.cs:224-247'
  - type: 'craft'
    text: '初始 20 次；每做出一次成品（含难吃的饭和鱼盒饭）扣 1 次，剩余次数写回物品说明，扣到 0 时整瓶移除'
    source: '据 CookingService.cs:147-166；Runtime.cs:1514-1518'
  - type: 'limit'
    text: '一次最多用 3 种不同调料；同一种多放仍只算一种，凑到 4 种会直接判为无效搭配'
    source: '据 CookingSelectionRules.cs:8-28'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后上架，进货清单里是 2 瓶.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:73-77,123-128)'
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 瓶；背包满时赠品保留待领.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_dark_soy'
  - 'fce_light_soy'
  - 'fce_vinegar'
  - 'fce_sugar'
  - 'fce_dish_recipe_stew_plain'
notes: '价格 40；品类 HOUSEHOLD_GOOD；占 1×2 格；带 FCE_SEASONING 标签，初始 20 次.(据 FishingCuisineExpansion.content.items.json:662-679；Runtime.cs:1514-1518)'
---
