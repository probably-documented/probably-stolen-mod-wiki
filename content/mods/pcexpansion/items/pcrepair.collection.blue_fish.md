---
item_id: 'pcrepair.collection.blue_fish'
mod: 'pcexpansion'
usage:
  - type: 'showcase'
    text: '放进收藏室展位后，每次用材料维修成功有 10% 概率返还 1 份实际消耗的材料；返还哪一份按该笔配方里的消耗数量加权抽取，每笔维修只判一次。'
    source: '据 CollectionBenefits.cs:172-180、CollectionMaterialReturn.cs:11-40、zh.csv:26'
  - type: 'limit'
    text: '只在完好、已陈列且是根物件时生效；破损、没取得或放进工作间都不算，返还的是材料不是现金。'
    source: '据 CollectionBenefits.cs:245-250、CollectionMaterialReturn.cs:23-40、zh.csv:26'
sources:
  - source: '下层装机佬里程碑'
    detail: '第 12 天起，累计用材料修好 20 件不同实物后，下层装机佬到店时对话里多出领取项，收下后先放柜台、满了转进工作间储物箱（据 CollectionQuestRules.cs:67-76、CollectionBusinessRuntime.cs:1477-1495、CollectionQuestDialogue.cs:89-92、zh.csv:24）。'
related:
  - 'pcrepair.collection.miku_plush'
  - 'pcrepair.collection.seven_dreams'
  - 'pcrepair.batch_service_tool'
  - 'pcrepair.collection.doctor_machine'
notes: '基价 0、占 2×3；藏品受保护，不能作为材料被配方消耗；陈列加成只在完好陈列时计入（据 CollectionItemDefinitions.cs:203-205、CollectionCatalog.cs:46、CollectionCraftingProtection.cs:15-40、CollectionBenefits.cs:245-250）。'
---
