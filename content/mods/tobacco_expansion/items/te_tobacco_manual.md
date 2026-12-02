---
item_id: 'te_tobacco_manual'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击打开成一本 8 页的书, 页面按插图排版, 右上角按钮关闭、页底箭头翻页；它保存为独立的一本书, 关掉再双击会回到原处。'
    source: '据 TobaccoManual.cs:44-84;TobaccoManualPages.cs:8-17'
  - type: 'learn'
    text: '8 页分别讲: 全流程与种子、水培与故事书、烟草丛与烘干机和 xuxu 小刀、盒装卷烟纸与针管和制烟机、鉴定手册与贴牌、印章机与生产商印章、外环区委托机、四枚生产商印章。'
    source: '据 TobaccoManualPages.cs:8-17'
  - type: 'limit'
    text: '它不检查阅读能力, 随时能翻；同样在手上的水培手册要先能阅读才打得开, 两本的翻阅门槛不一样。'
    source: '据 TobaccoManual.cs:30-38;TobaccoHydroponicGuide.cs:22'
sources:
  - source: '每日补发'
    detail: '醒来或开店时, 身上与所选背包里都没有这本手册, 就免费补一份到前柜台, 价格 0；三本手册各查各的, 丢了只补丢的那本。(据 TobaccoManualDelivery.cs:105-174;TobaccoMod.cs:136-137)'
related:
  - 'te_tobacco_hydroponic_guide'
  - 'te_cigarette_inspection_guide'
  - 'te_producer_stamp_machine'
  - 'te_cigarette_machine'
  - 'te_tobacco_sign'
notes: '价格 0, 占 2×3 格, 品类 DOCUMENT；8 页插图, 页码写在页脚。(据 TobaccoManual.cs:26-29;TobaccoManualPages.cs:8-17)'
---
