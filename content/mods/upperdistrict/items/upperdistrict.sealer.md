---
item_id: 'upperdistrict.sealer'
mod: 'upperdistrict'
usage:
  - type: 'drag-target'
    text: '把封装机拖到已经打开（已解锁、但仍是容器）的原版物资箱上重新封装：外形、名称、描述、价值、类型与上锁状态都换回关闭模板，箱里原有的东西一件不动'
    source: '据 UpperDistrict.Native/ModEntry.cs:643-708'
  - type: 'use'
    text: '封装时清掉箱子上的「已扫描」标记，违禁品状态先移除再按关闭模板的等级重设'
    source: '据 UpperDistrict.Native/ModEntry.cs:675-700'
  - type: 'use'
    text: '把封装机丢进背包或容器时，会优先去封装外层那只物资箱，而不是被丢进的那件容器'
    source: '据 UpperDistrict.Native/ModEntry.cs:756-771'
  - type: 'limit'
    text: '只能封上锁容器且当前处于打开状态；封装机不消耗，一只可以反复用，箱子被封回去后内容不再重抽'
    source: '据 UpperDistrict.Native/ModEntry.cs:643-660；UpperDistrict.Locale.zh.csv:40'
sources:
  - source: '搬家公司补货'
    detail: '搬家公司商店的柜台会为没有封装机的玩家补一件，买走后计入待补货，柜台重开时再补（据 UpperDistrict.Native.Core/MerchantAvailabilityRules.cs:13；UpperDistrict.Native/ModEntry.cs:3483-3494、3165-3175）'
related:
  - 'upperdistrict.hacker'
  - 'upperdistrict.crowbar'
  - 'upperdistrict.truck'
  - 'xiaowo_auction_forged_pass'
notes: '价值 500，占 2×2 格，是五件工具里最便宜的一件；封装只还原外观与锁状态，不会重新生成掉落（据 UpperDistrict.Native/ModEntry.cs:631-641、662-708，UpperDistrict.Locale.zh.csv:40）。'
---
