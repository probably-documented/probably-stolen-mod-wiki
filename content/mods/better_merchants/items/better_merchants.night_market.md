---
item_id: 'better_merchants.night_market'
mod: 'better_merchants'
usage:
  - type: 'use'
    text: '随身或店里持有时双击打开夜市平板窗口，再双击或按交互键切换开关；打开后会拦截原版检视窗，改由平板自己的窗口显示'
    source: '据 NightMarketInteract.cs:8-23;NightMarketWindow.cs:213-223'
  - type: 'order'
    text: '在夜市窗口选商店和商品、定数量和取货或送货方式后付款；取货加价 15%，送货加价 30%，送货由快递员把货送到柜台'
    source: '据 SpecialOrders.cs:192-194,1004-1008;NightMarketItemPanel.cs:533-558;SpecialOrderCourier.cs:61-65,75-113'
  - type: 'limit'
    text: '每家店最多同时挂 2 笔未完成订单；普通物品最多 3 件、机器类最多 1 件；备货日从下单次日起算并跳过该店歇业日，现金不足会被拒绝'
    source: '据 SpecialOrders.cs:198-202,284-296,448-466;NightMarketPay.cs:199-229'
  - type: 'order'
    text: '到订单页查看进度、取消未备好的订单并全额退款；备好后取货订单会在店里可取，送货订单由快递员送达，订单记录保留最近 100 条并分页显示'
    source: '据 NightMarketOrders.cs:82-95,137-146,215-229;SpecialOrders.cs:204-206,500-527'
sources:
  - source: '高科技窝点柜台'
    detail: '高科技窝点补货时向柜台投放一件夜市平板；已拥有或柜台上已有一件时不再投放，投放时优先摆上柜台，放不下则转进库存页 (据 HypertechLocation.cs:24-26;NightMarketTablet.cs:93-105;StockOffer.cs:65-85)'
  - source: '杰克逊博士半价拜访'
    detail: '第 20 天起每逢周六（day % 7 == 6），未拥有平板且未解锁 LLAVOIDED 时杰克逊会来店拜访；落座后生成一件带 -50 折扣的平板摆上柜台，对白说明是多年前从超科技商人处弄来的半价货；已拥有则不再触发，柜台上已有也不重复生成 (据 NightMarketTablet.cs:119-175,177-197;zh.csv:250)'
related:
  - 'better_merchants.night_market'
notes: '基础价值 2000、占 3×2 格；店内、隐藏仓库或随身持有的平板都算已拥有，已拥有后杰克逊不再为此来访 (据 NightMarketTablet.cs:60-67,80-91,135-139;footprints.json:170-172)。'
---
