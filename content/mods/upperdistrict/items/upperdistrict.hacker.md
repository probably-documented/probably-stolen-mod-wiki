---
item_id: 'upperdistrict.hacker'
mod: 'upperdistrict'
usage:
  - type: 'use'
    text: '内容窗就是电池仓（标题「黑客掌机 · 电池仓（每箱20电量）」）：放入一件归玩家所有、还能放出 20 电量的电池，掌机就能工作'
    source: '据 UpperDistrict.Native/ModEntry.cs:564-568、590-605；UpperDistrict.Locale.zh.csv:83'
  - type: 'drag-target'
    text: '把掌机拖到上锁的原版物资箱（安保、证据、医疗、工程、服务五种）上就能解锁，每箱抽走 20 电量；掌机本身不消耗，换电池后可继续用'
    source: '据 UpperDistrict.Native/ModEntry.cs:47、581-588、607-620'
  - type: 'use'
    text: '解锁后箱子仍处上锁状态时（解开失败）会把刚抽的 20 电量原样退回电池'
    source: '据 UpperDistrict.Native/ModEntry.cs:611-626'
  - type: 'limit'
    text: '目标必须是上锁的物资箱，且掌机与箱子都要归玩家所有；箱子已开、电量不足或没装电池时拖上去也不会触发'
    source: '据 UpperDistrict.Native/ModEntry.cs:581-605'
sources:
  - source: '搬家公司补货'
    detail: '搬家公司商店的柜台会给没有掌机的玩家上一件，价格按掌机价值；买走后计入待补货，柜台重开时再补（据 UpperDistrict.Native.Core/MerchantAvailabilityRules.cs:13；UpperDistrict.Native/ModEntry.cs:3483-3494、3165-3175）'
related:
  - 'upperdistrict.sealer'
  - 'upperdistrict.truck'
  - 'be_xuxu_high_battery'
  - 'xiaowo_auction_black_decoder'
notes: '价值 12000，占 2×2 格；本体带 3 级违禁品标记，电池另算；每开一箱固定 20 电量，不按箱子大小浮动（据 UpperDistrict.Native/ModEntry.cs:562-563、599、612）。'
---
