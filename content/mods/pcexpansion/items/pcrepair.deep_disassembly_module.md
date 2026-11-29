---
item_id: 'pcrepair.deep_disassembly_module'
mod: 'pcexpansion'
usage:
  - type: 'use'
    text: '装进批量拆修机的模组仓（占 2×2）后才解锁「逐层拆解」：拆整机时会连内部整件配件一起拆成机体与核心件，拆出来的整件配件再继续往下拆，产物全部进工作间储存箱。'
    source: '据 BatchServiceMachine.cs:144-147、BatchServiceMachine.cs:216-223、BatchServiceConversion.cs:98-162、zh.csv:701'
  - type: 'process'
    text: '每条队列条目可以单独在「单层拆解／逐层拆解」之间切换，同批能混着来；深拆不额外收钱也不额外耗电，整批仍是每次操作耗电 2。'
    source: '据 BatchServiceOperation.cs:157-212、BatchServiceOperation.cs:281-360、BatchServiceMachine.cs:225-234、zh.csv:723、zh.csv:700'
  - type: 'limit'
    text: '没装它时在队列里选逐层拆解会被挡回「请先在机器中安装深度拆解模组」；模组仓同时收通用模组，两种模组可以一起插。'
    source: '据 BatchServiceMachine.cs:144-147、BatchServiceOperation.cs:177-181、zh.csv:702'
  - type: 'order'
    text: '在机房电脑的洛夕硬件预订切到「设备」一栏下单，参考价 300 C；预订不扣款，次日到店按实际报价议价付款，设备共用订单名额、同款可重复预订。'
    source: '据 ServerOrderCatalog.cs:24、ServerOrderCatalog.cs:33-45、ServerRoomView.cs:2461、zh.csv:1269-1271'
sources:
  - source: '洛夕硬件预订'
    detail: '设备一栏固定列出批量拆修机、深度拆解模组、蓝图扫描仪、机体成型机、部件加工机和芯片封装机；下单只排单，洛夕下一游戏日送货，到柜按参考价上的行情与零售加价付款（据 ServerOrderCatalog.cs:24-45、zh.csv:1240、zh.csv:1244）。'
related:
  - 'pcrepair.batch_service_tool'
  - 'pcrepair.case_former'
  - 'pcrepair.parts_mill'
  - 'pcrepair.chip_packager'
  - 'pcrepair.component_scanner'
notes: '价值 300 C、占 2×2，只有 PCREPAIR_COMPUTER_SUPPLIES 一个品类；模块类型 MODULE_TYPE_PCREPAIR_DEEP_SERVICE，装好后整机待机功耗仍记 0，每次操作照常扣 2（据 BatchServiceMachine.cs:174-178、BatchServiceMachine.cs:199-205、BatchServiceMachine.cs:225-234）。'
---
