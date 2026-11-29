---
item_id: 'aq_empty_can'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'craft'
    text: '腌制台精制高级鱼子酱的三件原料之一: 与 1 份鱼子酱、1 份食用盐一起投入同一槽位, 点开始加工时立刻消耗'
    source: '据 ProcessingJob.cs:108-117、ProcessingJob.cs:227-230'
  - type: 'limit'
    text: '除这条精制线外没有别的配方收它: 腌肉只要肉和盐, 腌制台的罐头盒槽也只在精制鱼子酱时才算数'
    source: '据 BriningStation.cs:59-68、ProcessingJob.cs:118-130'
sources:
  - source: '水产供货商'
    detail: '常备物资, 每次来访的货单里都有一罐, 不受设备轮换批次影响. (据 AquacultureSupplier.cs:47-56)'
related:
  - 'aq_quality_caviar'
  - 'aq_salt'
  - 'aq_brining_station'
  - 'aq_aquaculture_handbook'
notes: '基础价 5, 占地 2×2; 精制只认 id 为 caviar 的普通鱼子酱, 已经做成高级鱼子酱的成品不能再回炉. (据 ExtensionItemDirectory.cs:10、ItemFootprints.cs:52、CaviarRecipe.cs:7-14)'
---
