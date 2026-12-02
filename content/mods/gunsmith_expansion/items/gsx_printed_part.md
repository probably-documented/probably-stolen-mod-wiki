---
item_id: 'gsx_printed_part'
mod: 'gunsmith_expansion'
usage:
  - type: 'drag-target'
    text: '拖到塑料打印枪上修枪：只认打印枪、蝰蛇、大黄蜂这三种塑料枪；枪当前状态要比「良好」更差，修完最多回到「良好」，一次消耗 1 个零件。'
    source: '据 PrintedParts.cs:37-70、Guns.cs:59、Guns.cs:72-79'
  - type: 'limit'
    text: '金属打印的哨兵10、喇叭管、打桩机、远瞻、斗牛犬、五七都修不了；枪不在自家名下时只接受客人留在店里的服务枪，自己的枪则要先处于可修状态。'
    source: '据 PrintedParts.cs:41-57、Guns.cs:57'
  - type: 'craft'
    text: '用打印芯片 gsx_chip_printed_part 在打印机里打：1 卷 3D 打印耗材、进度 20，一次出 3 个，是它目前唯一的来路。'
    source: '据 Printing.cs:126-133、Printing.cs:236-246'
sources:
  - source: '自行打印'
    detail: '芯片在军械库是 1 级货、标价 250（芯片价值 210）；芯片带 PRINTER_CHIP_TAG，订单簿与黑市人脉的折扣对它生效。（据 NightShop.cs:140、NightShop.cs:303-330）'
related:
  - 'gsx_chip_printed_part'
  - 'gsx_pocket_pistol'
  - 'gsx_compact_smg'
  - 'gsx_chip_pouch'
notes: '价格 12、占 3×2；MATERIAL，厂商 spacer，禁用了「对非自有物品使用」的标签但另接了自己的修理判定（据 PrintedParts.cs:20-33）。它不是 WEAPON_MOD_TAG，螺丝刀拆不了它，只能当修理件用掉（据 Salvage.cs:22-29）。'
---
