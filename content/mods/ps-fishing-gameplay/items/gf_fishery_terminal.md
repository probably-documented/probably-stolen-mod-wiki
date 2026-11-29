---
item_id: 'gf_fishery_terminal'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '双击打开终端，三个页签：威利商店（按渔具用品、加工设备、养殖设备、消耗用品、使用手册分类订购）、鱼类档案、任务委托；任务委托里付钱解锁养殖系统（650）与容器打印（300）'
    source: '据 TackleShop/TerminalLayoutView.cs:124-127; TackleShop/TerminalProductCatalog.cs:9-33; TackleShop/WillyServiceCatalog.cs:20,89'
  - type: 'order'
    text: '在威利商店下单：设备每周限 1 件，消耗品每天限 5 件，普通非消耗品每天 1 件；盐、辣椒、鱼油、超级盐、烈焰辣椒等调料不限量，价格按物品价值或设备定价结算'
    source: '据 TackleShop/TerminalPurchaseQuota.cs:25-43; TackleShop/TerminalProductCatalog.cs:86-115'
  - type: 'learn'
    text: '鱼类档案要交一条成体鱼（成长阶段 4 或 5）作样本，提交后样本被消耗、该鱼种档案解锁，之后能逐阶段查看形态与数据；鱼苗和幼鱼不算'
    source: '据 TackleShop/FishArchiveEligibility.cs:47-74; TackleShop/FisheryTerminalUI.cs:273-301'
sources:
  - source: '威利剧情开场赠送'
    detail: '与威利的名片一起发放：名片放到柜台上后，同一段剧情再把终端塞进仓库（据 TackleShop/StoryRuntime.cs:441-487; TackleShop/WillyTerminalGiftRuntime.cs:61-110）'
  - source: '威利渔具铺初始货架'
    detail: '开局货架就有 1 件，价格 300 信用点；终端本身是单件持有，已有一台时不会再刷出第二台（据 TackleShop/Runtime.cs:44-55; TackleShop/WillyOwnedStockRuntime.cs:6-19）'
related:
  - 'gf_fishery_ecosystem'
  - 'gf_fishery_printer'
  - 'gf_fishery_water_tank'
  - 'tackle_shop_canning_manual'
notes: '价格 300，占 4×2 格，类型 HOUSEHOLD_GOOD，带 terminal 挂接；单件持有；档案里机械鱼与螺石鱼要对应星球解锁后才可见（据 Fishing.Items.special-devices.json:22-39; TackleShop/WillyOwnedStockRuntime.cs:6-19; TackleShop/FishArchiveEligibility.cs:9-24）'
---
