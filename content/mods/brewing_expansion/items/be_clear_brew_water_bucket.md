---
item_id: 'be_clear_brew_water_bucket'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当储水容器用, 容量 60 L; 能像原版水壶一样装滤芯净化, 水量变化时按比例切换水位贴图'
    source: '据 WaterContainers.cs:16,40,61-64,77-98'
  - type: 'process'
    text: '从水源集水只认基础水、优质水、纯水、鬼水、锈水、沟流水六种水质, 超出剩余容量的部分不收'
    source: '据 WaterContainers.cs:166-178'
  - type: 'sell'
    text: '基础价 300, 摆在四十七的货架上卖, 每次进店补货'
    source: '据 WaterContainers.cs:16;FormalShopLayout.cs:35;FormalShop.cs:268-320'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(5,3)上就有一件, 基础价 300; 每次进店重新上货（据 FormalShopLayout.cs:35;FormalShop.cs:268-320）'
related:
  - 'be_clear_water_tank'
  - 'be_xuxu_super_water_bottle'
  - 'be_qingyun_filter'
  - 'be_large_brewing_barrel'
  - 'be_47_love_cup'
notes: '价格 300, 容量 60 L, 占 2×3 格; 八款储水容器里容量最大。(据 WaterContainers.cs:11-17)'
---
