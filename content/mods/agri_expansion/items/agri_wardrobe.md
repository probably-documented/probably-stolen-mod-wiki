---
item_id: 'agri_wardrobe'
mod: agri_expansion
title: ''
usage:
  - type: 'store'
    text: '衣物面板是 10×8 的滚动格，只收九种职业制服，且架上的件数合计不能超过 30；每页列 6 件，用上一页/下一页翻，状态行显示今日所穿、已存放数与页码'
    source: '据 AgriWardrobe.cs:65-77,84,113-118,145-157'
  - type: 'wear'
    text: '在「穿戴」页点一件制服即选定，按钮前会打 ●；「脱下制服」按钮清空选择。白天换装不算数，次日清早才结算生效，一次只能穿一套'
    source: '据 AgriWardrobe.cs:118-142,207-229;AgriTailoringManualText.cs:52-54'
  - type: 'effect'
    text: '生效时按所选制服的品质换算效果倍率：普通 1 倍、优秀 1.5 倍、完美 2 倍；衣柜只认仍放在自己衣物格里、且归自己所有的那件，制服被取走或卖掉，次日会自动清掉选择'
    source: '据 AgriWardrobe.cs:220-228,231-250;AgriTailoringRules.cs:34-45'
  - type: 'limit'
    text: '偶尔会把旧存档里的衣柜尺寸统一成 3×4，位置放不下时先保持原样，等腾出空间再改；这不是可自由旋转的普通家具格'
    source: '据 AgriWardrobe.cs:178-205'
sources:
  - source: '缝纫工艺解锁'
    detail: '网络升级「缝纫工艺」花 800、前置「退休农夫」，解锁时连同缝纫机与制衣笔记一起发放；若丢失且当前没有，医生处会重新上架（据 AgriTailoringAccess.cs:28-40,44-91）'
related:
  - 'agri_sewing_machine'
  - 'agri_tailoring_manual'
  - 'agri_uniform_scavenger'
  - 'agri_uniform_mechanic'
  - 'agri_uniform_breeder'
  - 'agri_uniform_gardener'
notes: '价格 300，占 3×4 格；同一套制服不能靠多买几件叠穿，衣服取走后第二天自然穿不上（据 AgriWardrobe.cs:79-83;AgriTailoringManualText.cs:52-54）。'
---
