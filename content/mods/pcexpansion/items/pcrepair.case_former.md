---
item_id: 'pcrepair.case_former'
mod: 'pcexpansion'
usage:
  - type: 'craft'
    text: '按图纸造六种机体（显卡、内存、固态、电源、风扇、散热器）和 T1–T5 空机箱；每件按工作量累计，机器每轮出 100 点加性能加成，排队最多 5 批。'
    source: '据 ProductionCatalog.cs:107-112、ProductionCatalog.cs:335-339、ProductionCycleMachine.cs:303-306、ProductionRuntime.cs:90'
  - type: 'process'
    text: '溶液要投本机熔炼仓：金属锭、废金属或内部清空的破损机箱都能熔，仓容 5000 mL；配方按件扣液，风扇机体 6 mL、显卡机体 29 mL、T1 机箱 118 mL，溶液不足就不开工。'
    source: '据 zh.csv:443-446、ProductionRuntime.cs:92、ProductionRuntime.cs:152-160、ProductionCatalog.cs:107-112'
  - type: 'learn'
    text: '图纸两条路：蓝图站按难度在第 6/12/24/40/55 天开卖，或拿合格样品去扫描仪研究；主板与机箱不能扫描，藏品也进不了扫描口。'
    source: '据 zh.csv:437-442、ProductionCatalog.cs:52-60、ProductionRecipe.cs:56-86'
sources:
  - source: '洛夕硬件预订'
    detail: '机房的设备目录里就有这台成型机，参考价 1600 C；订单先记下不扣钱，洛夕次日送货，到柜谈价成交后才算买到（据 ServerOrderCatalog.cs:31-45、ServerRoomView.cs:2461、zh.csv:1244）。'
related:
  - 'pcrepair.chip_packager'
  - 'pcrepair.parts_mill'
  - 'pcrepair.component_scanner'
  - 'pcrepair.computer_case_t1'
  - 'pcrepair.gpu_body'
notes: '基价 1600 C、占 3×3；开机后 18 W、关机 0 W，队列 5 批；5000 mL 溶液仓只归本机，别台机器的余量不能借用（据 ProductionCycleMachine.cs:205-222、ProductionCycleMachine.cs:291-301、ProductionRuntime.cs:90-92）。'
---
