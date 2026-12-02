---
item_id: 'agri_farm_handbook'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'read'
    text: '放进槽位或直接使用就翻开：目录页有从投入到取出的流程图和十六章目录（开机以前、修终端、接设备、第一茬、种子与轮作、水、电、仓库、牲畜、养鱼、作物模组、培养液、故障排查、埃诺莉合同、水培产出、牧场收成），点条目跳章'
    source: '据 AgriFarmHandbook.cs:96-119;AgriFarmHandbookText.cs:5-31'
  - type: 'details'
    text: '每章先给三张图的步骤和一条提示，再点「详细说明」翻老农场主的多页手记，可前后翻页；读到哪一章、哪一页都记在书上，下次打开直接回到那里'
    source: '据 AgriFarmHandbook.cs:120-198,210-251'
  - type: 'reference'
    text: '手记里是具体数目与规矩：修复各档材料、终端五档能照管几块地、每块地补水与矿物比例、发电与耗电明细、仓位按件数记、牲畜与鱼池的饲料和扩建上限、向埃诺莉交货的流程'
    source: '据 AgriFarmHandbookText.cs:5-31'
sources:
  - source: '随农场一次性发放'
    detail: '拥有 agri_integrated_farm 且从未领过时，首次进店或进农场会把手册放进共用物品栏、前排货架或农场导出格，并记下已领标记；代码里没有第二次发放（据 AgriFarmHandbook.cs:255-316;AgriFarmAccess.cs:256,360）'
  - source: '售价与占格'
    detail: '价格 0、占 2×3 格、属于 DOCUMENT，带便签纸封面（据 AgriFarmHandbook.cs:34-41,47-49）'
related:
  - 'agri_integrated_farm'
  - 'agri_integrated_farm_manual'
  - 'agri_crop_handbook'
  - 'agri_food_packer'
notes: '领过标记存在存档键 agri_expansion.farm.handbook_received 里；一旦记下就不再补发，丢掉要谨慎。手册本身价格 0、读页进度也随书保存（据 AgriFarmHandbook.cs:13,255-316,211-234）。'
---
