---
item_id: 'pcrepair.machine_handbook'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '在店铺库存里双击翻开：C1–C8 共八页，C1 带做第一件 T1 风扇转子，C2 认五台机器（批量拆修机、蓝图扫描仪、机体成型机、部件加工机、芯片封装机），C3 拆修与坏件，C4 扫描仪，C5 成型机溶液，C6 转子配方，C7 裸片封装，C8 队列与送货。'
    source: '据 HandbookPages.cs:117-176、zh.csv:408-467、ComputerManualHooks.cs:11-42'
  - type: 'use'
    text: '翻开后按册别标页：A 是装机册、B 是机房册、C 是机器册，页面上印着 C1–C8 的编号，示意图和正文逐条对照看，翻页与退出都在多页阅读器里。'
    source: '据 ComputerManualView.cs:819-821、HandbookPages.cs:117-176、ComputerManualView.cs:42-65'
  - type: 'limit'
    text: '书里的配方只是说明，不是图纸：C6/C7 讲转子和裸片怎么封装，真要开工还得去网络资料共享站买图纸，或拿合格样品用扫描仪研究。'
    source: '据 zh.csv:412、zh.csv:439、zh.csv:458-459、zh.csv:467'
  - type: 'limit'
    text: '不能拖进工作间储存箱：拖过去会被拦下并提示「手册请在店铺阅读」；只有工作间就绪时双击才能打开，否则只报「未能打开这本手册」。'
    source: '据 WorkroomStorageDragPatch.cs:52-63、zh.csv:2039、zh.csv:490、ComputerManualView.cs:42-65'
sources:
  - source: 'DIY 电脑商开局'
    detail: '只有选「DIY 电脑商」才发三本手册：和背包、部件加工机、0504 名片、电脑灯牌、破损 T1 机箱、T1 CPU 一起放到店内固定领取位；其它开局拿不到，商店也不卖（据 StartingPerkRules.cs:44-63、StartingGiftClaims.cs:137-141、zh.csv:1509-1513）。'
related:
  - 'pcrepair.assembly_handbook'
  - 'pcrepair.server_handbook'
  - 'pcrepair.parts_mill'
  - 'pcrepair.batch_service_tool'
  - 'pcrepair.chip_packager'
  - 'pcrepair.computer_case_t1_broken'
notes: '基价 25 C、占 2×3；DOCUMENT，带重要物品与指南纸标签，封面是 handbook_cover_c；和另两本手册一样只能留在店铺里读（据 NpcItemDefinitions.cs:252-268、ItemSprites.cs:303-311、StartingGiftClaims.cs:141）。'
---
