---
item_id: 'ce_outfit_sia_dream_castle'
mod: 'CyberElectronics'
usage:
  - type: 'use'
    text: '希娅在店里、好感大于 50、首访已完成时，对话里会出现「给你换一套衣服」；选「赠送 缠梦古堡」就会把实物交给她，该套服装永久解锁。双击这件服装也能在满足条件时直接打开换装菜单。'
    source: '据 CyberElectronics.Npcs.decompiled.cs:9332-9342、9512-9555、9679-9712、CyberElectronics.decompiled.cs:108821-108850'
  - type: 'use'
    text: '解锁后同一菜单里这一项变成「换上 缠梦古堡」；也可以从电话联系人叫她过来换装。换回原装只改外观，不会清掉解锁记录，两套希娅服装各自独立解锁。'
    source: '据 CyberElectronics.Npcs.decompiled.cs:9344-9360、9558-9620、9679-9712、9714-9745'
sources:
  - source: '博士工坊（发明家货架）'
    detail: '白天或夜间上门时，从机器、服装与剧情物品池里抽 1 到 3 件摆出；服装只在尚未解锁时进池，货架上的价值固定按 1000 计。抽选按当天存档记录，买走一件就记为已送，当天不再补同一件。 (据 CyberElectronics.decompiled.cs:31378-31398、31453-31466、31509-31640、31660-31705、CyberElectronics.Npcs.decompiled.cs:10189-10199)'
related:
  - 'ce_outfit_sia_struggle_iii'
  - 'ce_silverring_holo_phone'
  - 'ce_phone_repair_certificate'
notes: '价值 1000、占 4×4，品类 ce_electronics，显示为「电子产品 · 希娅服装」；赠出后实物消耗、只留解锁记录。未解锁时才会上架，解锁后不再出现在博士工坊。 (据 sia-outfits.json:16-25、CyberElectronics.decompiled.cs:31459-31466、CyberElectronics.Npcs.decompiled.cs:10077-10100)'
---
