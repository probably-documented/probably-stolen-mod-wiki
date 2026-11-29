---
item_id: 'be_xuxu_slim_water_bottle'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '当储水容器用, 容量 12 L; 模板是原版水罐 water_jug, 装不了滤芯, 有液体时会再叠一层按水色染色的同图'
    source: '据 WaterContainers.cs:14,40,61-72,122-144'
  - type: 'use'
    text: '接上 xuxu传输线后算储水来源, 自动给相连的酿造桶补水; 一个桶对水这类来源只留一个, 接新的会顶掉旧的'
    source: '据 MachineConnections.cs:65-79,238-276;Localization/zh.csv:204'
  - type: 'process'
    text: '从 xuxu水瓶打印机打印: 需要打印机到二级(累计 6 个电子元件), 每次扣 40kJ; 一级时这一档按钮是灰的'
    source: '据 WaterBottlePrinter.cs:15-21,37-39,75-78,123-131,210-256;Localization/zh.csv:20'
  - type: 'limit'
    text: '集水时不收超过剩余容量的部分; 只接管基础水、优质水、纯水、鬼水、锈水、沟流水六种水质, 其余交回原版'
    source: '据 WaterContainers.cs:166-180;ModCollectionCapacity.cs:4-18'
sources:
  - source: 'xuxu水瓶打印机'
    detail: '打印机升到二级后第二档解锁, 按钮写着「打印xuxu细水瓶（40电）」; 每次升级消耗 1 个电子元件, 每 6 个元件升一级（据 WaterBottlePrinter.cs:15-21,75-78,123-131;Localization/zh.csv:20）'
    probability: '解锁后可选这一档, 打出来的必定是细水瓶'
related:
  - 'be_xuxu_small_water_bottle'
  - 'be_xuxu_super_water_bottle'
  - 'be_xuxu_water_bottle_printer'
  - 'be_clear_brew_water_bucket'
  - 'be_clear_water_tank'
notes: '价格 40, 容量 12 L, 占 1×4 格; 比小水瓶多一倍容量、贵一倍, 但要多花 6 个电子元件把打印机升到二级。(据 WaterContainers.cs:14;WaterBottlePrinter.cs:15-21,75-78)'
---
