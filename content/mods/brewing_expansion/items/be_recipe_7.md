---
item_id: 'be_recipe_7'
mod: 'brewing_expansion'
usage:
  - type: 'learn'
    text: '归档发生在买下的瞬间: 手册在手就直接收录并销毁纸; 手册晚到也没关系, 开书时会把包里的纸一起补录'
    source: '据 BrewingManual.cs:68-89,101-128,155-173'
  - type: 'use'
    text: '解锁后 10 条情思配方排成 3 页(4/4/2), 页眉标 1 / 3 到 3 / 3; 前两行是桂花×2 与杨梅×2 的自配'
    source: '据 BrewingManualRecipes.cs:239-251,90,104'
  - type: 'craft'
    text: '桂花与杨梅是这一章的主角: 桂花×2 出桂魄流金、杨梅×2 出绛珠凝露, 都是 380; 混配多在 250 到 300, 两果混酿的错季书是 520'
    source: '据 BarrelWine.cs:36-37,57-60,95-96,347-362'
  - type: 'limit'
    text: '两样情思果实比凡间与远来果实贵一截, 混酿反而压价: 自配 380, 与凡间或远来果搭配只有 250 到 300, 唯一例外是两果混酿的错季书'
    source: '据 BarrelWine.cs:36-37,60,347-362;BrewingFruits.cs:53-54'
sources:
  - source: '四十七的柜台'
    detail: '柜台一次只放一张配方纸, 一天最多补一次; 抽到哪张与你已有几张无关, 只排除已拥有和已收录的（据 FormalVisitors.cs:478-492;RemainingItems.cs:105）'
related:
  - 'be_brewing_manual'
  - 'be_osmanthus_wine'
  - 'be_bayberry_wine'
  - 'be_cuoji_shu_wine'
  - 'be_pink_signal_wine'
  - 'be_recipe_8'
notes: '价格 50, 占 2×2 格; 手册第 7 章, 10 条排 3 页。(据 RemainingItems.cs:105;BrewingManualRecipes.cs:239-251)'
---
