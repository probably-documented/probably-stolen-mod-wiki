---
item_id: 'pcrepair.gpu_memory_8gb_broken'
mod: 'pcexpansion'
usage:
  - type: 'process'
    text: '拆破损 T5 卡时的常见产物：6 个子件按种子损 2、3 或 5 件，显存权重 3，坏件基本落在显存或核心上；坏条按完好 60 C 的 20% 记 12 C。'
    source: '据 ComponentAssembly.cs:216-330、ComponentAssembly.cs:28-33、ComponentRecipe.cs:96-107'
  - type: 'limit'
    text: '能塞进显卡组装，但整卡会跟着标成破损：可用显存只算没坏的条，坏条那 8 GB 不计入；装出来的破损卡上矿机不产币，也不计该卡电费。'
    source: '据 ComponentAssembly.cs:176-186、ComponentAssembly.cs:364-380、ServerRoomMiningModel.cs:195-207、zh.csv:921'
  - type: 'process'
    text: '显存组没有维修配方：拆修机里只能走报废按损坏件回材料，不能像显卡机体那样补废金属和打印耗材修回。'
    source: '据 PartProcessing.cs:7-63、PartProcessing.cs:82-140、ComponentItemDefinitions.cs:285-347'
sources:
  - source: '拆破损 T5 显卡'
    detail: '破损 T5 卡按整卡 20% 计价，拆件预算仍按完好 1589 C 分摊；判损几乎必碰到 4 个显存槽里的至少一条（据 ComponentAssembly.cs:189-215、ComponentAssembly.cs:216-330、ProductionCatalog.cs:165-170）。'
  - source: '破损机箱（T5 盲盒）'
    detail: 'T5 箱子的显卡位可能直接出破损 T5 卡，再拆就得到坏条；箱子内容开箱前已定，开箱只是解锁（据 CaseContents.cs:5-9、CrateLootPlanner.cs:314-316）。'
    probability: '每格 65% 出件，出件中 40% 为破损'
related:
  - 'pcrepair.gpu_memory_8gb'
  - 'pcrepair.gpu_memory_4gb_broken'
  - 'pcrepair.gpu_core_t5_broken'
  - 'pcrepair.gpu_body_broken'
  - 'pcrepair.component_gpu_t5_broken'
  - 'pcrepair.batch_service_tool'
notes: '价值 12 C（完好 60 C 的 20%）、占 1×1；材质同完好条，挂 PCREPAIR_BROKEN；拆卡预算按完好整卡 1589 C 分摊而不是按 12 C，子件完好值合计仍是 1589 C（据 ComponentAssembly.cs:28-33、ComponentAssembly.cs:189-215、HardwareEconomyPrices.cs:29）。'
---
