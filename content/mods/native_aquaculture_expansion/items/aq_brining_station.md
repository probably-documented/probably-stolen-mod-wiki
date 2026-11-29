---
item_id: 'aq_brining_station'
mod: 'native_aquaculture_expansion'
usage:
  - type: 'craft'
    text: '精制高级鱼子酱: 一个加工槽里放 1 份鱼子酱(id 为 caviar 的成品)、1 份食用盐、1 个空罐头盒, 点「开始加工」后三样各消耗 1 个单位, 睡两觉满 2 天才能「取出成品」'
    source: '据 ProcessingJob.cs:108-117、ProcessingJob.cs:135-167、ProcessingJob.cs:235-255'
  - type: 'process'
    text: '腌肉: 1 份鱼尸、鱼肉片或鼠肉加 1 份食用盐, 不需要空罐头盒; 成品价值按原料价值加 40% 重算, 鼠肉的朊病毒标记一并继承'
    source: '据 ProcessingJob.cs:120-130、ProcessingJob.cs:148-152、ProcessingJob.cs:299-306'
  - type: 'craft'
    text: '扩容: 往扩容格放一枚金属锭点「用金属锭扩容」, 每枚多开一个独立槽位, 默认 1 个、最多 4 个; 「切换槽位」在已开的槽位间翻页'
    source: '据 BriningStation.cs:165-172、BriningStation.cs:198-215'
  - type: 'use'
    text: '面板上的「水产养殖手册」按钮可以直接翻开图文手册, 不必先找书'
    source: '据 BriningStation.cs:222、AquacultureHandbook.cs:137-144'
sources:
  - source: '水产供货商'
    detail: '设备轮换第一批出售, 即第 1、7、13……天那次来访; 买下拓展后才会有供货商. (据 AquacultureSupplier.cs:14、AquacultureSupplier.cs:33-34)'
related:
  - 'aq_quality_caviar'
  - 'aq_salted_fish'
  - 'aq_salted_rat'
  - 'aq_salt'
  - 'aq_empty_can'
notes: '基础价 240, 品类 MACHINE, 占地 4×3; 每批固定 2 天, 原料在开始时消耗, 加工期间槽位锁定、成品槽被占时不能开下一批; 已腌制过的肉、完全腐烂的原料和垃圾级污染原料都不收. (据 BriningStation.cs:225-229、ProcessingJob.cs:26、ProcessingJob.cs:94-101、ItemFootprints.cs:29)'
---
