---
item_id: 'be_recipe_5'
mod: 'brewing_expansion'
usage:
  - type: 'learn'
    text: '这张纸的内容不会白买: 持有手册时买下就归档, 目录里原本灰着的"远凡交汇(未解锁)"变成可点的条目, 纸被销毁'
    source: '据 BrewingManual.cs:68-89,251-255,155-173'
  - type: 'use'
    text: '手册里最大的一章: 16 条远凡混酿排满 4 页, 每页 4 条, 页眉标 1 / 4 到 4 / 4; 前三行是荔枝配水稻、配苦艾、配辣椒'
    source: '据 BrewingManualRecipes.cs:219-237,90,104'
  - type: 'craft'
    text: '远来果配凡间果各一颗, 不分先后: 荔枝+水稻出荔枝糯米冰酿, 茉莉+水稻出茉香米酿, 珍妮莫罗+水稻出花嫁, 青提+小麦出碧麦流金; 全章 16 款统一 180'
    source: '据 BarrelWine.cs:47,50-55,82,283-286,295-298,197-200,307-310'
  - type: 'limit'
    text: '原料必须一边远来一边凡间: 两种远来果混酿在双远合酿, 同种自配在远来之酿; 这张纸上的 16 条互不重复'
    source: '据 BrewingManualRecipes.cs:212-238'
sources:
  - source: '四十七的柜台'
    detail: '她只上架你还没拥有、手册里也还没解锁的纸; 买下归档后同一张不会再出现, 8 张集满柜台就不再补配方（据 FormalVisitors.cs:478-510;RemainingItems.cs:103）'
related:
  - 'be_brewing_manual'
  - 'be_lychee_rice_wine'
  - 'be_moxiang_miniang_wine'
  - 'be_hua_jia_wine'
  - 'be_bimai_liujin_wine'
  - 'be_recipe_6'
notes: '价格 50, 占 2×2 格; 手册第 5 章, 16 条是全 8 章里条数最多的一章。(据 RemainingItems.cs:103;BrewingManualRecipes.cs:219-237)'
---
