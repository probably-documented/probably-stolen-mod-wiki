---
item_id: 'pcrepair.collection.tactical_690_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '在配件工作台选「处理 → 维修」提交专用材料：电子零件 ×6、线缆 ×3、金属螺丝 ×2；修好后身份直接换成完好 690，能陈列也能装机。'
    source: '据 CollectionCatalog.cs:53-58、CollectionRepair.cs:9-20、PartProcessing.cs:66-73、zh.csv:146'
  - type: 'process'
    text: '维修只扣材料、不收现金，材料先扣工作间、不足再扣储存箱；它是整件修复，不会像普通破损配件那样拆成子件。'
    source: '据 PartProcessing.cs:136-160、CollectionRepair.cs:9-20、zh.csv:146'
  - type: 'limit'
    text: '破损状态不生效：不能陈列、不能装机，展位面板把它标成「破损（不生效）」，只有修好后才计入收藏与展位效果。'
    source: '据 CollectionBenefits.cs:245-250、CollectionItemDefinitions.cs:199-215、zh.csv:132'
sources:
  - source: '拾荒'
    detail: '第 3 天起进入拾荒池，每次有效拾荒 10% 机会、每天最多判定 3 次，第 10 次有效机会保底；拾到的一律是破损件，不会直接给完好卡（据 CollectionProgress.cs:235-256、CollectionEarningRules.cs:48-63、zh.csv:127）。'
    probability: '每次 10%，第 10 次保底；每天最多 3 次'
related:
  - 'pcrepair.collection.tactical_690'
  - 'pcrepair.collection.e5_2666v3'
  - 'pcrepair.collection.doctor_machine'
  - 'pcrepair.collection.doctor_machine_broken'
  - 'pcrepair.batch_service_tool'
notes: '基价 0、占 2×4；破损件不计入收藏完成度与陈列加成，藏品受保护；修复配方是全 mod 仅有的两套藏品配方之一（据 CollectionItemDefinitions.cs:203-210、CollectionCatalog.cs:39、CollectionCatalog.cs:53-66、CollectionBenefits.cs:245-250）。'
---
