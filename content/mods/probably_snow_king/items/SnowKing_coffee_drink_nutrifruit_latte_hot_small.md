---
item_id: 'SnowKing_coffee_drink_nutrifruit_latte_hot_small'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'drag-target'
    text: '把珍珠、芋圆、啵啵、烧仙草、红豆里的任意一种拖到小杯上加料：每种 +2¢、耗小料 1 次（大桶是 +8¢、4 次）；每杯至多 3 种小料，同种只能加一次'
    source: '据 Topping.cs:465-513、515-600；据 README:133-136'
  - type: 'drag-target'
    text: '把罐装糖拖到小杯上加糖：每次 +10¢、甜度提升一档，每次耗糖 1 次（大桶是 4 次），到全糖后不能再加'
    source: '据 CannedSugar.cs:309-368；据 FruitIntoWaterDrink.cs:763-772'
  - type: 'sell'
    text: '可作为冰城 / 瑞雪爱好者订单的交付物：本款不是红茶基底（满足冰城订单「不能用红茶基底饮品」），又是热饮（满足瑞雪订单「只能是热饮」）；每杯须同时满足订单全部需求，结算按零售价乘 1.35～1.45'
    source: '据 DeliveryOrder.cs:60-64、279-310、338-346；据 README:195-209'
  - type: 'showcase'
    text: '摆进店铺展示柜会计入本 mod 饮品总值：当天多来一位奶茶 / 咖啡爱好者（二选一，50%），总值超过 100¢ 时来的是预算更厚的上层区顾客'
    source: '据 IceCityFan.cs:38、66-130；据 README:161-167'
sources:
  - source: '大桶拆分'
    detail: '只能由同款热饮大桶双击拆出：一桶拆 4 个小杯，每杯价值 = 大桶 ÷ 4，四杯合计不亏钱；柜台放不下时整次回滚（据 FruitIntoWaterDrink.cs:2627-2740；据 README:54、220）'
related:
  - 'SnowKing_coffee_drink_nutrifruit_latte_hot'
  - 'SnowKing_coffee_drink_nutrifruit_latte_cold_small'
  - 'SnowKing_coffee_drink_snowtop_latte_hot_small'
  - 'SnowKing_canned_coffee_bean'
notes: '小杯由同款热饮大桶拆出，不能直接用水罐调配或饮品机产出（饮品机只出大桶）。拆杯会连同小料、加糖、品质一起复制下来，热饮身份也跟着保留（据 FruitIntoWaterDrink.cs:2670-2720；据 DeliveryOrder.cs:309-312）。数据里没有固定标价：售价随大桶价格与加料、加糖变化（据 FruitIntoWaterDrink.cs:2501-2548）。'
---
