---
item_id: 'be_xuxu_warm_cup'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当水容器用, 容量 17000 ml, 占 2×3 格; 模板是原版水壶, 和原版水壶一样能插滤芯净化'
    source: '据 RemainingItems.cs:52,178-182;WaterContainers.cs:29-33'
  - type: 'process'
    text: '接水或从水源集水时以剩余容量为限, 装满后多出来的部分不进杯; 集水同样只认六种水质'
    source: '据 WaterContainers.cs:166-178;ModCollectionCapacity.cs:9-22'
  - type: 'sell'
    text: '基础价 200, 和 30 L 的清酿澄水箱同价, 容量却少 13 L'
    source: '据 RemainingItems.cs:51-52,152'
sources:
  - source: '容器盲盒'
    detail: '双击容器盲盒(基础价 1000)开出, 七件容器里暖心杯权重最高, 占 30%（据 RemainingConsumables.cs:175;RemainingItems.cs:90）'
    probability: '30%'
related:
  - 'be_xuxu_sweet_cup'
  - 'be_47_love_cup'
  - 'be_container_blindbox'
  - 'be_clear_water_tank'
  - 'be_qingyun_filter'
notes: '价格 200, 容量 17000 ml, 占 2×3 格; 八款储水容器里容量第三小, 下面只有 6 L 与 12 L 两款打印水瓶。(据 RemainingItems.cs:52;WaterContainers.cs:13-14)'
---
