---
item_id: 'pcrepair.batch_service_tool'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '把 1–5 件工作间库存或店里拿来的物品排进队列，切到维修模式就按配件工作台同一套材料配方修好原件，维修费为零、只扣设备电力；修好的原件与拆出的实物都进工作间储存箱。'
    source: '据 zh.csv:430、BatchServiceConversion.cs:164-192、BatchServiceOperation.cs:172、BatchServiceMachine.cs:225-233'
  - type: 'process'
    text: '切拆解模式时按单层把整件拆成子件；装上深度拆解模组后可逐层深拆，破损机箱盲盒也能直接拆，拆出的实物同样进储存箱。'
    source: '据 BatchServiceMachine.cs:111-113、BatchServiceMachine.cs:174-178、BatchServiceConversion.cs:74-98、zh.csv:654-655'
  - type: 'limit'
    text: '同一实物或其内部件不能重复入选，每次最多 5 件；每操作一次耗电 2，电量不足或供电不可用都不开工。'
    source: '据 BatchServiceOperation.cs:172-184、zh.csv:704、BatchServiceMachine.cs:225-240、zh.csv:715'
sources:
  - source: '洛夕硬件预订'
    detail: '在机房电脑的预订界面切到设备一栏，向洛夕订这台机器，参考价 120 C；预订不扣款，下一游戏日送到店里，到柜按实际报价议价付款（据 ServerOrderCatalog.cs:31-45、ServerRoomView.cs:2461、zh.csv:411、zh.csv:1240）。'
related:
  - 'pcrepair.deep_disassembly_module'
  - 'pcrepair.parts_mill'
  - 'pcrepair.case_former'
  - 'pcrepair.component_scanner'
notes: '基价 120 C、占 4×3；MACHINE／PCREPAIR_COMPUTER_SUPPLIES，待机 0 W、每次操作耗电 2；模组仓只收通用模组与深度拆解模组（据 BatchServiceMachine.cs:135-158、BatchServiceMachine.cs:199-205、BatchServiceMachine.cs:220-240）。'
---
