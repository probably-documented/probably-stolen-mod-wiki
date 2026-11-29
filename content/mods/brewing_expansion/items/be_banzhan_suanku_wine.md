---
item_id: 'be_banzhan_suanku_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '一颗苦艾草果实配一颗柠檬, 两颗一起放进空酒瓶, 加酵母和 750 毫升水发酵, 出来就是半盏酸苦(顺序不分先后); 也可以把两种果实各压成原浆, 在酿造桶里批量酿'
    source: '据 BarrelWine.cs:44,271-274;BrewingBarrel.cs:444,447-448'
  - type: 'sell'
    text: '成酒可以卖给任意 NPC, 销售额按基础价值累计酿酒证书进度; 放进流年酒柜陈化, 每陈化 1 天价值 +3'
    source: '据 BarrelWine.cs:44,448-451;NiniCertificates.cs:16-23;LiunianWineAge.cs:33'
  - type: 'limit'
    text: '品质分只认两颗果实的得分: 6 分升到琼浆玉液(+75%), 7 分升到云液玉髓(+100%); 果实分之外, 加了两颗果实再 +1, 好酵母与好水各 +1'
    source: '据 BarrelWine.cs:421-460;Localization/zh.csv:644'
sources:
  - source: '空酒瓶发酵'
    detail: '空瓶里放两颗果实、酵母和 750 毫升水即可开酿, 果实组合决定成品配方; 苦艾草配柠檬即为此酒, 换成柠檬配甘蔗则是半盏酸甜（据 Localization/zh.csv:653;BarrelWine.cs:263-274）'
  - source: '酿造桶批量'
    detail: '把两种果实压成原浆后在酿造桶里酿: 原浆区放两份、空瓶区放原版空酒瓶、酵母区放酵母, 每瓶耗 750 毫升水与两份原浆各 1 次用量, 一批最多 4 瓶（据 BrewingBarrel.cs:444-448;FruitPulp.cs:9）'
related:
  - 'be_wormwood_fruit'
  - 'be_lemon_fruit'
  - 'be_wormwood_seed'
  - 'be_lemon_seed'
  - 'be_suantian_banzhan_wine'
  - 'be_bipo_liuguang_wine'
  - 'be_large_brewing_barrel'
notes: '价格 115, 成品占 1×4 格; 同价的酸甜款是柠檬配甘蔗, 不是这一瓶。(据 BarrelWine.cs:42-44,442)'
---
