---
item_id: 'gf_return_note'
mod: 'ps-fishing-gameplay'
usage:
  - type: 'use'
    text: '双击或激活后打开手记面板，读取自动生成的正文：先写带回了一些收获、这趟什么也没带回来，或还有些东西留在回航货箱里，再写返航原因（捕食者、水下撞击、暗礁、玻璃洞穴、电站、某处事故、凌晨四点超时、迷路、主动中止、丢竿、中断），被救援船送回时补一句救援说明'
    source: '据 TackleShop.Mod.Items.Setup.Attachments/ReturnNoteAttachment.cs:11-23; TackleShop/ReturnNoteRuntime.cs:31-48; TackleShop/ReturnNoteComposition.cs:7-47; TackleShop/ReturnNoteReaderPatch.cs:13-41'
  - type: 'story'
    text: '每次潮汐远征结束都会生成一张回航记录：正常回港、被迫返航、主动中止、读档发现旧版进行中航程时都会创建，记录返航原因、是否有收获、是否还有待领货物，并随返航队列交付'
    source: '据 TackleShop/TidalExpeditionRuntime.cs:11296-11345,13346-13365,21039-21053,22402-22410; TackleShop/ExpeditionReturnQueueService.cs:35-44; TackleShop/ExpeditionReturnDeliveryService.cs:29-43,169-185'
  - type: 'limit'
    text: '只作记录用、不回收也不参与加工；价格 0，占 2×2 格；领取待领货物时回航记录单独计数，只领到记录会提示本次已领取回航记录'
    source: '据 Fishing.Items.documents.json:1-18; TackleShop/TidalExpeditionRuntime.cs:26586,27542-27545; TackleShop/ExpeditionReturnDeliveryService.cs:68,114'
sources:
  - source: '潮汐远征返航结算'
    detail: '返航时 CreateReturnNote 生成一条带 ReturnNoteReceipt 的 LootRecord 排入 PendingReturns，经回航货箱领取后物化为物品并写入原因、细节与标志位；旧版进行中网格读档失败也会补一张原因为 interrupted 的记录（据 TackleShop/TidalExpeditionRuntime.cs:11313-11345,13346-13365,21039-21053,22402-22410; TackleShop/ExpeditionReturnQueueService.cs:9-51; TackleShop/ExpeditionReturnDeliveryService.cs:29-125）'
    probability: '不随机：每次远征返航固定生成 1 张'
notes: '价格 0，占 2×2 格，类型 DOCUMENT；打开时刷新 HANDNOTE_TITLE 为回航记录、HANDNOTE_BODY 为自动组合正文、HANDNOTE_SIGN 留空、HANDNOTE_FONT 设 1，同时更新每项物品的 GF_RETURN_NOTE_REASON/DETAIL/FLAGS 标签（据 Fishing.Items.documents.json:1-18; TackleShop/ReturnNoteRuntime.cs:22-48; TackleShop/ReturnNoteComposition.cs:7-47）'
related:
  - 'pstide_return_cargo_box'
  - 'gf_harpoon'
  - 'gf_sardine'
---
