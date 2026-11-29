---
item_id: 'upperdistrict.truck'
mod: 'upperdistrict'
usage:
  - type: 'use'
    text: '自带 20×8 的货舱（标题「搬家卡车 · 货舱」），可以把背包和容器整件塞进去，当作移动货架用'
    source: '据 UpperDistrict.Native/ModEntry.cs:713-722；UpperDistrict.Locale.zh.csv:86'
  - type: 'use'
    text: '本身也按背包初始化，出门时可以被选作外出背包；手套、撬棍放在货舱里同样算「已带入」，警戒上限与多拿一件的加成照常生效'
    source: '据 UpperDistrict.Native/ModEntry.cs:722-723、5784-5808'
  - type: 'limit'
    text: '占地 4×4，是五件工具里最大的一件；塞不进剩余空间不足 4×4 的容器或货架'
    source: '据 UpperDistrict.Native/ModEntry.cs:715；UpperDistrict.Locale.zh.csv:85'
sources:
  - source: '搬家公司补货'
    detail: '搬家公司商店的柜台会给没有卡车的玩家补一件，买走后计入待补货，柜台重开时再补（据 UpperDistrict.Native.Core/MerchantAvailabilityRules.cs:13；UpperDistrict.Native/ModEntry.cs:3483-3494、3165-3175）'
related:
  - 'upperdistrict.crowbar'
  - 'upperdistrict.gloves'
  - 'upperdistrict.hacker'
  - 'upperdistrict.sealer'
  - 'be_cyber_bag'
notes: '价值 8000，占 4×4 格，内舱 20×8 格；货舱是容器而非背包栏位，装进去的东西仍按容器规则存取（据 UpperDistrict.Native/ModEntry.cs:715-723）。'
---
