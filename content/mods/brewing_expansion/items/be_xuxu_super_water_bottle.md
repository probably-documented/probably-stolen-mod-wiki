---
item_id: 'be_xuxu_super_water_bottle'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当储水容器用, 容量 18 L, 占 2×4 格; 水量变化时按剩余量切水位贴图, 液体颜色跟着内容物走'
    source: '据 WaterContainers.cs:15,61-64,77-98,122-144'
  - type: 'process'
    text: '从水源集水只认基础水、优质水、纯水、鬼水、锈水、沟流水六种水质, 超出剩余容量的部分不收'
    source: '据 WaterContainers.cs:166-178;ModCollectionCapacity.cs:9-22'
  - type: 'limit'
    text: '没有滤芯槽: 载入时摘掉 FILTER_CONTAINER_TAG, 装不了青筠、凝露、樱绯; 要净化得先倒进能装滤芯的容器, 或拿便携净水器对它用'
    source: '据 WaterContainers.cs:15,69-72;WaterContainerDefinition.cs:21;RemainingItems.cs:48-50'
  - type: 'sell'
    text: '基础价 60, 三款打印水瓶里最贵; 商店货架上没有, 只能靠打印机产出'
    source: '据 WaterContainers.cs:13-15;WaterBottlePrinter.cs:25-27'
sources:
  - source: 'xuxu水瓶打印机'
    detail: '打印机升到 3 级(攒满 12 个普通电子元件)后第三个按钮才亮, 点一次扣 60 电产出一个空瓶（据 WaterBottlePrinter.cs:25-27,75-78,186-198,307-374）'
related:
  - 'be_xuxu_small_water_bottle'
  - 'be_xuxu_slim_water_bottle'
  - 'be_xuxu_water_bottle_printer'
  - 'be_xuxu_water_purifier_middle'
  - 'be_clear_brew_water_bucket'
notes: '价格 60, 容量 18 L, 占 2×4 格; 比 12 L 细水瓶高一格, 打印耗电也从 40 涨到 60。(据 WaterContainers.cs:14-15;WaterBottlePrinter.cs:25-27)'
---
