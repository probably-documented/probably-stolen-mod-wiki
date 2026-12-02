---
item_id: 'be_cuofu_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '空酒瓶里放两颗果实、酵母和 750 毫升水发酵; 只要配对里最高的一档是情思(桂花、杨梅), 又没有专属配方, 出来就是错付——例如桂花配黄瓜、杨梅配柠檬'
    source: '据 BarrelWine.cs:395,410-419'
  - type: 'limit'
    text: '有专属配方的组合不会出它: 桂花配柠檬是桂信迟酸, 桂花配杨梅是错季书, 杨梅配茉莉是粉色信号; 配到遗光档(虚空李、星尘莓)则改归余烬'
    source: '据 BarrelWine.cs:161-164,347-350,359-362,410-419'
  - type: 'sell'
    text: '基础价 220, 卡在异调(115)与余烬(460)之间; 放进流年陈化, 每陈化 1 天价值 +3'
    source: '据 BarrelWine.cs:70,414-416,448-451;LiunianWineAge.cs:33'
sources:
  - source: '空酒瓶发酵'
    detail: '两颗果实、酵母和 750 毫升水; 配方表里没列出的组合按最高稀有度归瓶, 情思档就是这瓶, 所以它是桂花与杨梅的兜底酒（据 BarrelWine.cs:410-419,421-460）'
  - source: 'xuxu酿造桶批量'
    detail: '把桂花或杨梅压成原浆, 与另一种普通果实原浆一起进酿造桶, 同样按未列出配方结算到这瓶（据 BrewingBarrel.cs:449;BarrelWine.cs:410-419）'
related:
  - 'be_osmanthus_fruit'
  - 'be_bayberry_fruit'
  - 'be_cuoji_shu_wine'
  - 'be_yidiao_wine'
  - 'be_yujin_wine'
  - 'be_misc_wine'
  - 'be_large_brewing_barrel'
notes: '价格 220, 成品占 1×4 格; 配方不固定, 用哪两颗果实决定风味, 名字与售价都不变。(据 BarrelWine.cs:70,410-419,442)'
---
