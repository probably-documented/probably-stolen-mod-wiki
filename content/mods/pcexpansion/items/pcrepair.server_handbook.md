---
item_id: 'pcrepair.server_handbook'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '在店铺库存里双击翻开 B1–B8 共八页：B1 让第一台矿机跑完一晚、B2 显存与矿池、B3 今晚为什么没开机、B4 模式电费与保养、B5 服务器租约、B6 卖币成交预览、B7 自动出售、B8 账本三笔数。'
    source: '据 ComputerManualHooks.cs:11-36、HandbookPages.cs:176-226、zh.csv:346-405'
  - type: 'use'
    text: 'B5 把服务器流程单独讲透：配置由装入的 CPU 与内存决定，签约会锁定配置并预留供电散热，租期内不能拆装或取走；收款日可以先花这笔现金，但账本仍按每个履约日确认收入。'
    source: '据 HandbookPages.cs:203-207、zh.csv:378-383、ServerRoomEconomy.cs:532-640'
  - type: 'limit'
    text: '不能拖进工作间储存箱：拖到箱子上会被拦下并提示「手册请在店铺阅读」，只能留在店铺库存里双击开书。'
    source: '据 WorkroomStorageDragPatch.cs:58-62、WorkroomStorage.cs:1618-1621、zh.csv:2039'
sources:
  - source: 'DIY 电脑商开局'
    detail: '只有选择「DIY 电脑商」开局才发：三本手册（装机 A、机房 B、机器 C）与背包、部件加工机、0504 名片、电脑灯牌、一台破损 T1 机箱和一颗 T1 CPU 一起发到店内固定领取位（据 StartingPerkRules.cs:50-63、StartingGiftClaims.cs:137-141、zh.csv:1509-1513）。'
related:
  - 'pcrepair.assembly_handbook'
  - 'pcrepair.machine_handbook'
  - 'pcrepair.server_case_t1'
  - 'pcrepair.mining_case_t1'
  - 'pcrepair.sign_computer'
notes: '基价 25 C、占 2×3；DOCUMENT，带 IMPORTANT_TAG 与 GUIDE_PAPER_TAG；商店不卖，换其他开局也拿不到（据 NpcItemDefinitions.cs:264-269、NpcItemDefinitions.cs:326-331、StartingGiftClaims.cs:137-141）。'
---
