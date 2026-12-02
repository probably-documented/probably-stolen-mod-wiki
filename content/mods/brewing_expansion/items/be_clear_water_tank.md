---
item_id: 'be_clear_water_tank'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当储水容器用, 容量 30 L; 模板是原版水壶, 和原版水壶一样能插滤芯净化'
    source: '据 RemainingItems.cs:51,178-182;WaterContainers.cs:19-33'
  - type: 'story'
    text: '开局就送一件: 建新店时的起始物资里包含它, 不用花钱买'
    source: '据 FormalTraits.cs:99'
  - type: 'sell'
    text: '基础价 200, 四十七的货架上也有, 每次进店补货'
    source: '据 RemainingItems.cs:51,152;FormalShopLayout.cs:34;FormalShop.cs:268-320'
sources:
  - source: '开局赠送'
    detail: '起始场景直接发到手里, 和酵母、空酒瓶、酿酒灯牌、净水滤芯一起给（据 FormalTraits.cs:97-104）'
  - source: '四十七的酿酒商店'
    detail: '货架坐标(3,3)上另有一件, 基础价 200; 每次进店重新上货（据 FormalShopLayout.cs:34;FormalShop.cs:268-320）'
related:
  - 'be_clear_brew_water_bucket'
  - 'be_xuxu_warm_cup'
  - 'be_xuxu_sweet_cup'
  - 'be_qingyun_filter'
  - 'be_incubator'
notes: '价格 200, 容量 30 L, 占 2×3 格; 与甜心杯容量相同, 但便宜一半。(据 RemainingItems.cs:51-53)'
---
