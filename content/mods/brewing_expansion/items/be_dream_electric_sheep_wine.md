---
item_id: 'be_dream_electric_sheep_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '星尘莓配茉莉花: 两颗果实塞进空酒瓶, 加酵母和 750 毫升水, 发酵结束就得到梦见电子羊; 这一组是固定的双果配方, 换掉任何一颗都会变成别的酒'
    source: '据 zh.csv `be_manual_flow_3`;FormalRecipeFermentation.cs:16-30;BarrelWine.cs:149-152'
  - type: 'process'
    text: '大批量走酿造桶: 星尘莓原浆与茉莉花原浆各一份进原料区, 空瓶与酵母各按瓶数补齐, 每瓶 750 毫升水; 两份原浆都有 4 次用量, 一批 4 瓶'
    source: '据 BrewingBarrel.cs:310-320,444-449;FruitPulp.cs:9'
  - type: 'sell'
    text: '基础价 560, 卖给顾客即按此累计证书进度; 进流年酒柜陈化, 每 1 天价值 +3'
    source: '据 NiniCertificates.cs:15-34;LiunianWineAge.cs:15,33'
sources:
  - source: '空瓶发酵'
    detail: '空酒瓶里放一颗星尘莓和一朵茉莉花, 加酵母与 750 毫升水; 发酵结束后由配方表判成梦见电子羊（据 zh.csv `be_manual_flow_3`;FormalRecipeFermentation.cs:16-30;BarrelWine.cs:149-152）'
  - source: '酿造桶批量'
    detail: '把两种果实压成原浆后进桶: 原料区放两份、空瓶区放原版空酒瓶、酵母区放酵母, 桶里加够水后点「开始酿造」（据 BrewingBarrel.cs:294-320;BarrelWine.cs:449）'
related:
  - 'be_stardust_berry_fruit'
  - 'be_jasmine_fruit'
  - 'be_stardust_berry_seed'
  - 'be_jasmine_seed'
  - 'be_pink_signal_wine'
  - 'be_moxiang_miniang_wine'
  - 'be_large_brewing_barrel'
notes: '价格 560, 成品占 1×4 格; 与粉色信号(杨梅配茉莉花)、茉香米酿(茉莉花配水稻)共用茉莉花这一味。(据 BarrelWine.cs:87,149-152,161-164,295-298)'
---
