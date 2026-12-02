---
item_id: 'SnowKing_topping_taro'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'drag-target'
    text: '拖到本店的大桶饮品上加料：售价 +8¢，消耗 4 次使用次数；每桶至多 3 种小料，同种只能加一次'
    source: '据 Topping.cs:35-43、498-513、515-600；据 README:133-137'
  - type: 'drag-target'
    text: '拖到小杯饮品上加料：售价 +2¢，消耗 1 次使用次数；同样受每杯至多 3 种、同种只加一次的限制'
    source: '据 Topping.cs:37-43、515-600'
  - type: 'resource'
    text: '一份 20 次，按加料次数扣；扣到 0 自动销毁。还没买下来的货不能加进饮品，拖上去会被拒绝'
    source: '据 Topping.cs:29、526-531、576-589；据 README:137'
sources:
  - source: '刀具切繁星果糊'
    detail: '用带刀刃的原版工具（菜刀、厨房刀、美工刀、玻璃刀等）点繁星果糊，一次固定产出珍珠和芋圆各一份；柜台空间不足时整次回滚，果糊保持原样（据 Topping.cs:126、603-668；据 README:48-50）'
  - source: '冰城批发员'
    detail: '冰城仓每趟固定上架啵啵、烧仙草、红豆三种小料，另从含全部小料的随机池补货；芋圆可能出现在随机补货里，但不保证每趟都有（据 WholesaleStock.cs:27、93-96、147-187；据 README:133-137、152-153）'
related:
  - 'SnowKing_topping_pearl'
  - 'SnowKing_topping_bobo'
  - 'SnowKing_topping_grass_jelly'
  - 'SnowKing_topping_red_bean'
  - 'SnowKing_drink_cheese'
notes: '价格不固定，按剩余次数折算：满 20 次 = 半个繁星果糊的价格，剩几次就值几成，用完归零并销毁（据 Topping.cs:341-374、576-589）。刀具一次给出的珍珠加芋圆合计正好等于一个繁星果糊，拆开卖不赚不亏（据 README:143-144）。'
---
