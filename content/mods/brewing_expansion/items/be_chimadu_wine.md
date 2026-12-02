---
item_id: 'be_chimadu_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '一颗辣椒配一颗花椒, 两颗一起放进空酒瓶, 加酵母和 750 毫升水发酵, 出来就是赤麻渡, 顺序不分先后; 也能各压成原浆, 在酿造桶里批量酿'
    source: '据 BarrelWine.cs:41,259-262;BrewingBarrel.cs:444-448'
  - type: 'sell'
    text: '成酒可以卖给任意 NPC, 销售额按基础价值累计酿酒证书进度; 放进流年酒柜陈化, 每陈化 1 天价值 +3'
    source: '据 BarrelWine.cs:448-451;NiniCertificates.cs:16-23;LiunianWineAge.cs:33'
  - type: 'limit'
    text: '品质分只认两颗果实的得分: 6 分升到琼浆玉液(+75%), 7 分升到云液玉髓(+100%); 果实分之外, 用两颗果实再 +1, 酵母与优质水各 +1'
    source: '据 BarrelWine.cs:485-490;zh.csv:644;BrewingWineQuality.cs:10,118-145'
sources:
  - source: '空酒瓶发酵'
    detail: '空瓶里放两颗果实、酵母和 750 毫升水开酿, 果实组合决定成酒配方; 辣椒配花椒即为此酒, 换成辣椒配柠檬则是熔岩（据 Localization/zh.csv:653;BarrelWine.cs:259-262）'
  - source: '酿造桶批量'
    detail: '把辣椒与花椒各压一份原浆, 在酿造桶里放两份原浆、空瓶与酵母, 每瓶耗 750 毫升水, 一批最多 4 瓶（据 BrewingBarrel.cs:444-448;FruitPulp.cs:9）'
related:
  - 'be_chili_fruit'
  - 'be_sichuan_pepper_fruit'
  - 'be_chili_wine'
  - 'be_sichuan_pepper_wine'
  - 'be_large_brewing_barrel'
notes: '价格 115, 成品占 1×4 格; 名字里的「渡」是边境站对它的叫法, 配方就是辣椒加花椒。(据 BarrelWine.cs:41,442)'
---
