---
item_id: 'be_100k_anniversary_wine'
mod: 'brewing_expansion'
usage:
  - type: 'craft'
    text: '两颗赞赞果一起放进空酒瓶, 加酵母和 750 毫升水发酵, 出来就是这瓶纪念酒; 也能压成原浆在酿造桶里批量酿, 配方只认两颗赞赞果'
    source: '据 BarrelWine.cs:86,145-148;BrewingBarrel.cs:444-448'
  - type: 'limit'
    text: '价值固定为 0, 流年酒柜不会给它加龄涨价, 只作纪念收藏, 卖不出钱'
    source: '据 AnniversaryGifts.cs:8-13,21-29;FormalCollectorAgeEligibility.cs:10'
sources:
  - source: '四十七的酿酒商店'
    detail: '赞赞果摆在货架(坐标 4,15), 基础价 0, 每次进店补一颗; 攒两颗同酿即得纪念酒, 果实本身也按 0 价值计（据 FormalShopLayout.cs:76;FormalShop.cs:283-320;AnniversaryGifts.cs:5-7,21-29）'
  - source: '空酒瓶发酵'
    detail: '空瓶里放两颗果实、酵母和 750 毫升水开酿, 果实组合决定成酒配方; 这瓶是唯一以两颗赞赞果为配方的酒（据 Localization/zh.csv:653;BarrelWine.cs:143-148,421-460）'
related:
  - 'be_zanzan_fruit'
  - 'be_large_brewing_barrel'
  - 'be_brewing_manual'
  - 'be_liunian_ager'
notes: '价格 0, 成品占 1×4 格; 物品说明写着庆祝酿酒拓展 100k 订阅, 价值在界面上显示为无价。(据 BarrelWine.cs:86,442;AnniversaryGifts.cs:47-58)'
---
