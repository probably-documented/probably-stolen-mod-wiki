---
item_id: 'pstide_return_cargo_box'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '双击打开 16×12 的货箱格，手动把本次返航的货物逐件取出，也可以点「全部取出」；箱子取空后会在下一帧的空箱检查里自动销毁回收'
    source: '据 TackleShop/ReturnCargoBoxRuntime.cs:58-74,117-150,364-413'
  - type: 'story'
    text: '来源是潮汐远征返航：鱼舱里带 CargoX/CargoY 的待领取货物会按批次装进货箱，箱子先放进玩家物品栏；三把钥匙与鱼叉属于特殊返航物，直接转交，不进箱子'
    source: '据 TackleShop/ExpeditionReturnQueueService.cs:9-51; TackleShop/ExpeditionReturnDeliveryService.cs:9-105; TackleShop/TidalExpeditionRuntime.cs:12558-12580'
  - type: 'limit'
    text: '台面和仓库放不下某件货物时，那件货物留在鱼舱的待领取记录里、货箱保留；下次交付重试，同一批次不会重复生成箱子'
    source: '据 TackleShop/ReturnCargoBoxRuntime.cs:204-259; TackleShop/ExpeditionReturnDeliveryService.cs:61-100,129-142'
sources:
  - source: '潮汐远征返航交付'
    detail: '返航时先完成原版归航，再把鱼舱 Haul 里带舱位坐标的记录排进 PendingReturns，并调用 Deliver 逐件装进货箱；箱体用 PSTide.ReturnCargoBatch 标签绑定返航批次，重复交付会复用同一只箱子（据 TackleShop/TidalExpeditionRuntime.cs:12558-12580; TackleShop/ExpeditionReturnQueueService.cs:9-51; TackleShop/ExpeditionReturnDeliveryService.cs:9-105; TackleShop/ReturnCargoBoxRuntime.cs:204-259）'
    probability: '不随机：鱼舱里有待领取货物就生成'
  - source: '取货后清理'
    detail: '从箱里取出任意一件都会触发一次空箱检查；只有箱子已标记交付完成、格子取空才销毁，未取完的箱子继续保留（据 TackleShop/ReturnCargoBoxRuntime.cs:152-169,364-413）'
related:
  - 'gf_harpoon'
  - 'gf_sardine'
  - 'gf_redtail_fish'
  - 'gf_big_eye_fish'
notes: '价格 0，外观占 6×4 格，内部 16×12；Types 为空、音效 Native，不算食材或材料（据 Fishing.Items.special-devices.json:78-93; TackleShop/ReturnCargoBoxRuntime.cs:66-70）'
---
