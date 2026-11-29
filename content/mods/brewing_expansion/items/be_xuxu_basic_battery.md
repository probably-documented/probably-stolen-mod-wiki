---
item_id: 'be_xuxu_basic_battery'
mod: 'brewing_expansion'
usage:
  - type: 'use'
    text: '装进机器的电池槽供电: 原浆浓缩器、种子孵化器、xuxu水瓶打印机、酒瓶打印机和流年都留了电池槽; 容量 200kJ, 浓缩每份原浆扣 8kJ、打印水瓶扣 20 到 60kJ, 电量见底就停'
    source: '据 RemainingItems.cs:45,156-164;WaterBottlePrinter.cs:37-39;Localization/zh.csv:69'
  - type: 'process'
    text: '每晚自动回复 6kJ, 只要它在自己的持有物品里就行, 不必插在机器上; 回充在过夜的周期结算里触发, 补到容量上限为止'
    source: '据 RemainingItems.cs:160-162,392-407;Localization/zh.csv:271'
  - type: 'use'
    text: '电量按比例换贴图: 满电用本体图, 80% 以上 _4, 60% 以上 _3, 40% 以上 _2, 20% 以上 _1, 更低用 _0'
    source: '据 RemainingItems.cs:357-369'
  - type: 'sell'
    text: '商店基础价 600; 定义价 800 在制造时先减去容量 200, 电量本身另算'
    source: '据 RemainingItems.cs:45,163-165;FormalShopLayout.cs:43'
sources:
  - source: '四十七的酿酒商店'
    detail: '货架坐标(1,7)摆一件满电的, 基础价 600; 每次进店重新上货（据 FormalShopLayout.cs:43;FormalShop.cs:266-320）'
  - source: '同排的零电版'
    detail: '货架 (0,7) 另摆一件零电同款: 电量清零、估值改成 200 并打上 BE_XUXU_BASIC_EMPTY_VARIANT, 说明也换成零电版文案, 写明基础估值 200、零电 200、满电 400（据 FormalShop.cs:301-309;Localization/zh.csv:458）'
related:
  - 'be_xuxu_mid_battery'
  - 'be_xuxu_high_battery'
  - 'be_xuxu_water_bottle_printer'
  - 'be_liunian_ager'
  - 'be_incubator'
notes: '价格 600(定义价 800 减容量 200), 占 1×2 格; 供电带宽固定 20; 三档里容量最小、回充最慢。(据 RemainingItems.cs:45,159-164)'
---
