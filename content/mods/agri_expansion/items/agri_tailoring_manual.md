---
item_id: 'agri_tailoring_manual'
mod: agri_expansion
title: ''
usage:
  - type: 'read'
    text: '放在身上或桌上点开，会翻开一本 15 页的笔记：先是开工前的总说明，接着基础、高级、奢侈三档各一页流程，再是裁剪/缝合/校准的手感与成衣定价两页，最后九页每套制服各占一页'
    source: '据 AgriTailoringManual.cs:60-107;AgriTailoringManualText.cs:5-55'
  - type: 'guide'
    text: '每套制服那页列着「要做这身，先替我备好」的完整配装清单、制服示意图和这个行当的穿着效果说明；材料按页背下来再开机器就不会白投'
    source: '据 AgriTailoringManual.cs:96-107;AgriTailoringManualText.cs:57-66'
  - type: 'persist'
    text: '合上书再打开会回到上次读到的那页，页码存在物品自己的标签里；换机器、重开存档都跟着书走'
    source: '据 AgriTailoringManual.cs:54,108-114'
sources:
  - source: '缝纫工艺解锁'
    detail: '网络升级「缝纫工艺」花 800、前置「退休农夫」，解锁时连同缝纫机与衣柜一起发放；若丢失且当前没有，医生处会重新上架（据 AgriTailoringAccess.cs:28-40,44-91）'
related:
  - 'agri_sewing_machine'
  - 'agri_wardrobe'
  - 'agri_uniform_scavenger'
  - 'agri_uniform_mechanic'
  - 'agri_uniform_breeder'
  - 'agri_uniform_gardener'
notes: '价格 40，占 2×3 格；带重要物品与机械手册标签，是九套制服配方与玩法的唯一书面出处（据 AgriTailoringManual.cs:20-38）。'
---
