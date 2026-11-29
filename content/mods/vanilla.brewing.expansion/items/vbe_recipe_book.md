---
item_id: 'vbe_recipe_book'
mod: 'vanilla.brewing.expansion'
usage:
  - type: 'use'
    text: '右键激活配方书打开书页界面, 可以左右翻页、放大窗口和关闭; 角色必须处于能阅读的状态才能翻开'
    source: '据 PaperBookRegistry.cs:692-712'
  - type: 'learn'
    text: '书里是这个 mod 唯一的完整规则表: 第一页前言, 第二到七页依次是荧光莓果酿、"星光"咖啡利口酒、果儿酿药酒、镭闪菇酿、韧棉茅台、青草莫士忌, 第八页是液体好运与两种酵母反应器的获取方式'
    source: '据 Books/recipe_book.json:82,127,169,211,253,295,337,379'
  - type: 'limit'
    text: '只认一本: 柜台发放和菜单补发都先查货架里有没有同 id 的书, 已拥有时不再多给'
    source: '据 RecipeBookDelivery.cs:30-45,66-75'
sources:
  - source: '开局柜台赠送'
    detail: '开店第一天拉开卷帘门时, 若货架和柜台里都没有这本书, 就生成一本放上柜台, 并记下已发放; 之后开门都不再补发（据 RecipeBookDelivery.cs:8-28）'
  - source: '模组菜单补发'
    detail: 'Ctrl+Shift+B 打开模组菜单, 点补发手册按钮; 没有书时放一本到柜台, 已有则提示已拥有（据 ModMenu.cs:34,103,159-187）'
related:
  - 'vbe_super_bioreactor'
  - 'vbe_synth_bioreactor'
  - 'vbe_wine_case'
notes: '价格 25, 类型为文件, 带重要物品与指南纸标签; 全书 8 页, 书页设计尺寸 333×465、实际窗口 666×930（据 Books/recipe_book.json:15-22,82-379;PaperBookRegistry.cs:697-705）'
---
