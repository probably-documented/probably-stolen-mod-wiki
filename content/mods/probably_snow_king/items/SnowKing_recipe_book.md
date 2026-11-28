---
item_id: 'SnowKing_recipe_book'
mod: 'probably_snow_king'
title: ''
usage:
  - type: 'use'
    text: '双击或使用手册打开配方窗口，查本模组全部饮品配方（第一代、第二代红茶、第三代咖啡，装了酿酒拓展时还有联动 6 款）'
    source: '据 RecipeBook.cs:665-681、817-899；据 README:138'
  - type: 'reference'
    text: '窗口里也能看到调配方法：把装了萃取液的水罐倒向原版空瓶装水，按浓度出杯，每种萃取物每 7.5% 算一份、每份出一杯，正常 15% 出两杯'
    source: '据 RecipeBook.cs:341-349'
  - type: 'use'
    text: '米黄纸面窗口可拖标题栏移动、拖右下角缩放、滚轮翻页，A- / A+ 调字号，Esc 或右上角 × 关闭；饮品机面板底部的【配方手册】按钮也能打开同一本'
    source: '据 RecipeBookWindow.cs:180-224、585-605；据 README:138-140'
sources:
  - source: '开局发放'
    detail: '进店时若没找到配方手册，就自动发一本放到柜台并写入存档标记；已经持有就不再发，丢了会补（据 RecipeBook.cs:352-411；据 README:138）'
  - source: '冰城分仓库'
    detail: '拨 2006 约冰城批发员上门，固定带货里含配方书；玩家已经持有时这一件不上架（据 WholesaleStock.cs:35-54；据 README:152-153）'
related:
  - 'SnowKing_lemon_hammer'
  - 'SnowKing_phone_card'
  - 'SnowKing_drink_machine'
  - 'SnowKing_canned_black_tea'
  - 'SnowKing_lemon'
notes: '价格 25¢，占 2×3 格，物品类型为文档（据 RecipeBook.cs:271、279、323）。手册内容按当前已加载的配方动态生成，没装酿酒拓展时联动 6 款不会出现（据 RecipeBook.cs:817-827）。'
---
