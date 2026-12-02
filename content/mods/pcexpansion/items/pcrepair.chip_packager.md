---
item_id: 'pcrepair.chip_packager'
mod: 'pcexpansion'
usage:
  - type: 'craft'
    text: '封装裸片：GPU 裸片做 T1–T5 显卡核心，存储裸片做显存 4/8GB、内存 4/8/16GB 与闪存 256/512/1024GB，SSD 主控裸片做 T1–T5 主控，无盖 CPU 配线材与电子元件封成同档 CPU；每批上限 2–24 件，基础良率 80–90%。'
    source: '据 ProductionCatalog.cs:113-206、ProductionCatalog.cs:275-299、ProductionCatalog.cs:341-344'
  - type: 'process'
    text: '原料走机房电脑里的芯片公司供货：裸片与无盖 CPU 每次订一种、两天后到店按箱付款；封装机只从储存箱取实物金属锭和耗材，不借成型机的溶液，缺料不开工。'
    source: '据 zh.csv:459-467、zh.csv:752、ProductionRuntime.cs:152-160、ProductionCatalog.cs:123-127'
sources:
  - source: '洛夕硬件预订'
    detail: '设备目录里最贵的一台，参考价 3000 C；同样先预订、次日由洛夕送到，议价付款后才归店里（据 ServerOrderCatalog.cs:31-45、ServerRoomView.cs:2461、zh.csv:1239-1244）。'
related:
  - 'pcrepair.case_former'
  - 'pcrepair.parts_mill'
  - 'pcrepair.gpu_die'
  - 'pcrepair.memory_die'
  - 'pcrepair.component_cpu_t1'
notes: '基价 3000 C、占 3×2；开机后 32 W、关机 0 W，队列 5 批；模组仓只收通用模组，芯片封装没有溶液仓（据 ProductionCycleMachine.cs:205-222、ProductionCycleMachine.cs:291-301、ProductionRuntime.cs:90）。'
---
