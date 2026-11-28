---
item_id: 'agri_uniform_mechanic'
mod: agri_expansion
title: ''
usage:
  - type: 'drag-target'
    text: '放进衣柜（3×4 摆件，最多存 30 件）的衣物格里，再在穿戴列表选中；选定的那一身次日早上起床才生效，白天改选要等明早，一次只能穿一套，把衣服取走第二天就自然穿不上'
    source: '据 AgriWardrobe.cs:84,118-120;AgriTailoringManualText.cs:48-55;AgriUniformItems.cs:109-141'
  - type: 'use'
    text: '穿在身上期间：机器耗电 −25%、模组退化或损坏概率 −50%、会自学的模组成长速度 +100%（普通品质）；品质每高一档按 1.5 倍、两档按 2 倍放大，完美时是 −50%、−100%、+200%'
    source: '据 AgriUniformItems.cs:109-141;AgriTailoringManualText.cs:57-60'
  - type: 'craft'
    text: '在缝纫机上分三步做：裁剪用基础布料×6，缝合再添 3D 打印耗材×2 并耗 10 电，配装要螺丝刀×1、等离子切割机×1、电子元件（普通）×2、金属螺丝×4、电浆草叶×6，另加卷绒×2 与短角豚皮×2，再耗 10 电并搁一夜；合计 20 电、一夜'
    source: '据 AgriTailoringRules.cs:8-19,53-60,71-78,104-107,140-148,216-238;AgriTailoringManualText.cs:14-23'
  - type: 'limit'
    text: '品质按布料四成、裁剪缝合校准小游戏六成合计：不到 65 算普通，65 起优秀，90 起完美；裁歪或漏针只扣手艺分，不会把衣服做废。售价是材料价值加 300 工钱，再按普通 1、优秀 1.2、完美 1.5 倍计'
    source: '据 AgriTailoringRules.cs:21-51;AgriTailoringManualText.cs:39-55;AgriUniformItems.cs:72-107'
sources:
  - source: '缝纫机制衣'
    detail: '开通「缝纫工艺」（价 800，前置退休农夫）后由王尔德发放缝纫机、衣柜和制衣笔记，弄丢可在博士柜台补买；成衣架满了会把做好的衣服先收着，不往地上扔（据 AgriTailoringAccess.cs:24-90;AgriTailoringManualText.cs:9）'
    probability: '按订单做完三步即出成品；小游戏失手只影响品质分（据 AgriTailoringManualText.cs:39-46）'
  - source: '配装材料'
    detail: '卷绒出自卷绒兽、短角豚皮出自短角豚，都是本 mod 的养殖产物；螺丝刀、等离子切割机、电子元件、金属螺丝是原版或已有材料。这一步另耗 10 点电并留一夜（据 AgriTailoringRules.cs:140-148,216-238;AgriLivestockItems.cs:50-52）'
    probability: '不涉及概率，材料齐备即能开工'
related:
  - 'agri_uniform_scavenger'
  - 'agri_fabric_basic'
  - 'agri_wardrobe'
  - 'agri_sewing_machine'
  - 'agri_fleece'
  - 'agri_shorthog_hide'
notes: '占 2×4 格，不能堆叠；不穿在身上时只是一件家居用品。耗电与模组相关的修正只在穿着的当天有效，换装要提前一晚在衣柜里登记（据 AgriUniformItems.cs:59,66;AgriWardrobe.cs:84,118）。'
---
