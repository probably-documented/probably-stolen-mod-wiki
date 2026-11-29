---
item_id: 'pcrepair.assembly_handbook'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '在店铺库存里双击阅读：翻开 A1–A11 共十一页，从破箱开封、槽位与整机装配讲到开机检测、维修、回收、买家、采购单和收藏室；翻页与退出都在阅读器的多页界面里。'
    source: '据 ComputerManualHooks.cs:11-36、HandbookPages.cs:7-9、HandbookPages.cs:97-103、zh.csv:264'
  - type: 'limit'
    text: '往工作间储存箱里拖手册会被拦下，并提示「手册请在店铺阅读」；它只能留在店铺库存里，靠双击开书。'
    source: '据 WorkroomStorageDragPatch.cs:59-63、WorkroomStorage.cs:1618-1621、zh.csv:2039'
sources:
  - source: 'DIY 电脑商开局'
    detail: '只有选择「DIY 电脑商」开局才发放：三本手册与背包、部件加工机、0504 名片、电脑灯牌、一台破损 T1 机箱和一颗 T1 CPU 一起发到店内的固定领取位（据 StartingPerkRules.cs:44-63、StartingGiftClaims.cs:141、zh.csv:1509-1513）。'
related:
  - 'pcrepair.machine_handbook'
  - 'pcrepair.server_handbook'
  - 'pcrepair.computer_case_t1_broken'
  - 'pcrepair.component_cpu_t1'
  - 'pcrepair.parts_mill'
notes: '基价 25 C、占 2×3；DOCUMENT，带重要物品与指南纸标签；商店不卖，换其他开局也拿不到（据 NpcItemDefinitions.cs:259-268、StartingGiftClaims.cs:137-141、zh.csv:264）。'
---
