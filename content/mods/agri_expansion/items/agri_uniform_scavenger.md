---
item_id: 'agri_uniform_scavenger'
mod: agri_expansion
title: ''
usage:
  - type: 'drag-target'
    text: '放进衣柜（3×4 摆件，最多存 30 件）的衣物格里，再在穿戴列表选中；选定的那一身次日早上起床才生效，白天改选要等明早，一次只能穿一套，把衣服取走第二天就自然穿不上'
    source: '据 AgriWardrobe.cs:84,118-120;AgriTailoringManualText.cs:48-55;AgriUniformItems.cs:109-141'
  - type: 'use'
    text: '穿在身上期间：每天可拾荒的次数 +2、受伤概率 −50%、每次带回的收成期望 +50%（普通品质）；品质每高一档按 1.5 倍、两档按 2 倍放大，完美时是 +4 次、−100%、+100%（每件都多带一件）'
    source: '据 AgriUniformItems.cs:109-141;AgriTailoringManualText.cs:57-60'
  - type: 'craft'
    text: '在缝纫机上分三步做：裁剪用基础布料×6，缝合再添 3D 打印耗材×2 并耗 10 电，配装要工具箱×1、金属锭×2、止血藤×4、线缆×2 与短角豚皮×2，再耗 10 电并搁一夜；合计 20 电、一夜'
    source: '据 AgriTailoringRules.cs:8-19,53-60,71-78,104-107,129-140,216-238;AgriTailoringManualText.cs:14-23'
  - type: 'limit'
    text: '品质按布料四成、裁剪缝合校准小游戏六成合计：不到 65 算普通，65 起优秀，90 起完美；裁歪或漏针只扣手艺分，不会把衣服做废。售价是材料价值加 300 工钱，再按普通 1、优秀 1.2、完美 1.5 倍计'
    source: '据 AgriTailoringRules.cs:21-51;AgriTailoringManualText.cs:39-55;AgriUniformItems.cs:72-107'
sources:
  - source: '缝纫机制衣'
    detail: '开通「缝纫工艺」（价 800，前置退休农夫）后由王尔德发放缝纫机、衣柜和制衣笔记，弄丢可在博士柜台补买；成衣架满了会把做好的衣服先收着，不往地上扔（据 AgriTailoringAccess.cs:24-90;AgriTailoringManualText.cs:9）'
    probability: '按订单做完三步即出成品；小游戏失手只影响品质分（据 AgriTailoringManualText.cs:39-46）'
  - source: '配装材料'
    detail: '短角豚皮出自本 mod 的短角豚，按张计；工具箱、金属锭、止血藤、线缆是原版材料。痞子行当的成衣还要这一步的 10 点电与一夜等待（据 AgriTailoringRules.cs:129-140,216-238;AgriLivestockItems.cs:50-52）'
    probability: '不涉及概率，材料齐备即能开工'
related:
  - 'agri_uniform_mechanic'
  - 'agri_fabric_basic'
  - 'agri_wardrobe'
  - 'agri_sewing_machine'
  - 'agri_shorthog_hide'
  - 'agri_dressing_composite'
notes: '占 2×4 格，不能堆叠；不穿在身上时只是一件家居用品，穿上后才套用拾荒相关修正。衣柜一次只登记一套，换行当要提前一晚备好（据 AgriUniformItems.cs:59,66;AgriWardrobe.cs:84,118）。'
---
