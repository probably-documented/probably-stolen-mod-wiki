---
item_id: 'be_desperate_dove_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '杨梅配星尘莓: 两种果实各一颗放进空酒瓶, 加酵母和 750 毫升水发酵, 出来就是绝望的白鸽; 换成两份原浆进酿造桶批量酿, 配方只认这两颗果实'
    source: '据 zh.csv `be_manual_flow_3`;FormalRecipeFermentation.cs:16-30;BarrelWine.cs:189-192'
  - type: 'sell'
    text: '基础价 700, 卖给顾客按这个数累计酿酒证书进度; 卖之前先过一遍流年酒柜, 每陈化 1 天再加 3 点价值'
    source: '据 NiniCertificates.cs:15-34;LiunianWineAge.cs:15,33'
  - type: 'limit'
    text: '果实分照算, 之外双果再 +1、酵母 +1、优质水 +1; 6 分是琼浆玉液(+75%), 7 分是云液玉髓(+100%), 配方酒与原版荧光莓果酿同一套算法'
    source: '据 zh.csv `be_manual_quality_rules`;BrewingWineQuality.cs:10,110-121'
sources:
  - source: '空瓶发酵'
    detail: '空酒瓶里放一颗杨梅和一颗星尘莓, 加一份酵母与 750 毫升水; 发酵完由配方表判成绝望的白鸽, 两颗果实谁先放都一样（据 zh.csv `be_manual_flow_3`;FormalRecipeFermentation.cs:16-30;BarrelWine.cs:189-192）'
  - source: '酿造桶批量'
    detail: '杨梅原浆与星尘莓原浆各一份进原料区, 再补空瓶、酵母与水, 每瓶 750 毫升; 两份原浆各 4 次用量, 一批最多 4 瓶（据 BrewingBarrel.cs:310-320,449;FruitPulp.cs:9）'
related:
  - 'be_bayberry_fruit'
  - 'be_stardust_berry_fruit'
  - 'be_bayberry_seed'
  - 'be_stardust_berry_seed'
  - 'be_scarlet_circus_wine'
  - 'be_xingluo_maitian_wine'
  - 'be_large_brewing_barrel'
notes: '价格 700, 成品占 1×4 格; 组合酒里只低于星尘挽歌的 1200, 比 666 一档的收藏酒还贵。(据 BarrelWine.cs:67,97,442)'
---
