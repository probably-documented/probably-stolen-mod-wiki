---
item_id: 'fce_sugar'
mod: 'fishing-cuisine-expansion'
usage:
  - type: 'craft'
    text: '作为必需调料参与八道配方：仰望星空煲、落红、翠玉龙飨、代糖亮汁鱼排、大裂口、荧光莓蒸鱼、琥珀烤鱼干、梦帆；放调料区，靠它给咸鲜或酸味收口'
    source: '据 Runtime.cs:224,225,226,228,233,237,239,242'
  - type: 'craft'
    text: '初始 20 次；每成功出一次菜扣 1 次（含难吃的饭和鱼盒饭），剩余次数写回物品说明，扣到 0 时整瓶移除'
    source: '据 CookingService.cs:147-166；Runtime.cs:1514-1518'
  - type: 'limit'
    text: '糖不算盐也不去腥，盐度辣度只看盐和辣椒；一次最多同时用 3 种不同调料，仰望星空煲这种三瓶全占的配方再加任何第四种都会被拒'
    source: '据 CookingIngredientRules.cs:19-27；CookingSelectionRules.cs:17-22'
  - type: 'craft'
    text: '它常和老抽或酱油同用做亮壳与收汁（仰望星空煲、翠玉龙飨、琥珀烤鱼干），也常和酸味搭配（落红、代糖亮汁鱼排）；重复放糖不会额外加分，只会多耗一瓶的使用次数'
    source: '据 Runtime.cs:225,226,233,237,242；CookingSelectionRules.cs:17-22；CookingRecipeRules.cs:20-39；CookingService.cs:147-166'
sources:
  - source: '威利的渔具铺'
    detail: '开通料理经营后上架，进货清单里是 2 瓶.(据 ps-fishing-gameplay/TackleShop/Runtime.cs:77,123-128)'
  - source: '料理开业套装'
    detail: '联系威利办理 1000 信用点的开业套装时随包发放 1 瓶；背包满时赠品保留待领.(据 CuisineUnlockService.cs:15-19,183-246；CuisineUnlockApi.cs:17)'
related:
  - 'fce_light_soy'
  - 'fce_vinegar'
  - 'fce_dark_soy'
  - 'fce_dish_recipe_stew_dark'
  - 'fce_dish_recipe_steam_berry'
notes: '价格 40；品类 HOUSEHOLD_GOOD；占 1×2 格；带 FCE_SEASONING 标签，初始 20 次.(据 FishingCuisineExpansion.content.items.json:681-699；Runtime.cs:1514-1518)'
---
