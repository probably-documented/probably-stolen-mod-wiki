---
item_id: 'xiaowo_auction_container'
mod: 'xiaowo_night_auction'
usage:
  - type: 'use'
    text: '在店铺里双击打开取货窗口:标题是本箱的分类名,里面是 9×9 提取区和一枚「填充提取区」按钮;每按一次就把箱内货物按顺序摆进提取区,直到摆不下为止'
    source: '据 AuctionContainer.cs:262-311,313-325,602-690;AuctionContainerDoubleClickPatch.cs:7-21'
  - type: 'process'
    text: '提取区只认拍卖场自己的内部标签,手动往窗口里塞东西会被 MayHaveValidInventorySlot 直接判否;箱内货物必须先摆进提取区、再取出,才算真正到手'
    source: '据 AuctionContainerIntakePatch.cs:5-17;AuctionContainer.cs:602-690,773-780'
  - type: 'limit'
    text: '中标并付款后由拍卖场投递到店铺库存,本身不进夜拍的货物池;玩家背包里没有 2×2 空位时投递会挂起等待,不会丢货'
    source: '据 AuctionState.cs:340-390,458-530;AuctionController.cs:1926-1975;AuctionContainer.cs:107-134'
sources:
  - source: '夜拍中标投递'
    detail: '不是从集装箱货池里抽出来的货物:每场竞拍的标的本身就是一只按分类生成的集装箱,拍下并付款后写入待投递记录,回到店铺、库存放得下 2×2 时才生成实物(据 AuctionState.cs:340-390,458-530;AuctionController.cs:1926-1975)'
related:
  - 'xiaowo_auction_phone_card'
  - 'xiaowo_auction_century_vintage'
  - 'xiaowo_auction_ceramic_fuse'
  - 'xiaowo_auction_colony_painting'
notes: '价格字段 100(源码写死 SetValue(100)),占 2×2 格;名字与贴图随箱内分类切换(医疗/奢侈品/违禁品/工程),数据里的图标只是工程版;CONTAINER_ITEM_TAG 被关掉,没有商人收购标签,单位 1 且不可堆叠(据 AuctionContainer.cs:107-134,186-193;AuctionCatalog.cs:43-52,74-82;AuctionMerchantRelations.cs:155-170)。'
---
