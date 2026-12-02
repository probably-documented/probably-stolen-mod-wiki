---
item_id: 'be_xuxu_mid_battery'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '装进机器电池槽供电: 容量 350kJ, 比初级多 150kJ; 同一套机器(原浆浓缩器、孵化器、两款打印机、流年)都认它, 电量耗光机器就停'
    source: '据 RemainingItems.cs:46,156-164'
  - type: 'process'
    text: '每晚自动回复 8kJ, 不要求插在机器上, 放在自己的持有物品里就会在过夜结算时回充'
    source: '据 RemainingItems.cs:160-162,392-407;Localization/zh.csv:273'
  - type: 'use'
    text: '电量变化直接改贴图: 满电本体图, 之后 80%／60%／40%／20% 各降到 _4／_3／_2／_1, 再低是 _0'
    source: '据 RemainingItems.cs:357-369'
  - type: 'sell'
    text: '商店基础价 850; 定义价 1200 先减去容量 350, 剩下来的才是标价, 电量另算'
    source: '据 RemainingItems.cs:46,163-165;FormalShopLayout.cs:44'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(2,7)有售, 基础价 850; 每次进店重新上货（据 FormalShopLayout.cs:44;FormalShop.cs:266-320）'
related:
  - 'be_xuxu_basic_battery'
  - 'be_xuxu_high_battery'
  - 'be_xuxu_water_bottle_printer'
  - 'be_liunian_ager'
  - 'be_incubator'
notes: '价格 850(定义价 1200 减容量 350), 占 1×2 格; 供电带宽 20; 作者给它的定位是第二代作品, 容量与回充都在初级和高级之间。(据 RemainingItems.cs:46,159-164;Localization/zh.csv:273)'
---
