---
item_id: 'be_recipe_3'
mod: 'brewing_expansion'
usage:
  - type: 'learn'
    text: '买下这张纸时, 只要店里的《酿酒手册》在你手上, 它会当场把这章抄进目录并把纸销毁; 先有纸后拿到手册也行, 开书时会把包里的纸一并补录'
    source: '据 BrewingManual.cs:68-89,101-128,155-173;BrewingManualPurchase.cs:6-13'
  - type: 'use'
    text: '解锁后从手册目录翻进去: 这一章 14 条配方排成 4 页, 前 3 页各 4 条、末页 2 条, 页眉右侧标 1 / 4 到 4 / 4, 末页底部印着"凡间与凡间的相逢"'
    source: '据 BrewingManualRecipes.cs:180-211,90,101-122'
  - type: 'craft'
    text: '照纸上的组合备料即可: 小麦配水稻出故穗, 花椒配水稻出英雄, 两样凡间果各一颗进空酒瓶, 加酵母与 750 毫升水发酵; 全章 14 款都是 115 的入门价'
    source: '据 BarrelWine.cs:40,94,255-258,177-180;Localization/zh.csv:653'
  - type: 'limit'
    text: '没解锁也酿得出来, 解锁只是让手册里能翻到; 反过来, 没买下时鼠标悬停这张纸只显示"尚未解锁。购买后即可查看内容。"'
    source: '据 RecipeReadAccess.cs:17-28;BarrelWine.cs:143-408;Localization/zh.csv:457'
sources:
  - source: '四十七的柜台'
    detail: '她来店上货时, 如果柜台还有空位, 会从"你没买过、手册里也还没收录"的配方纸里随机抽一张摆上, 单价 50; 同一天最多补一张（据 FormalVisitors.cs:478-510;RemainingItems.cs:101）'
related:
  - 'be_brewing_manual'
  - 'be_gusui_wine'
  - 'be_daopo_shuanggan_wine'
  - 'be_hero_wine'
  - 'be_wheat_fruit'
  - 'be_rice_fruit'
notes: '价格 50, 占 2×2 格; 手册 8 章里的第 3 章, 14 条全部是两两凡间果实的组合。(据 RemainingItems.cs:101,152-153;BrewingManualRecipes.cs:195-211)'
---
