---
item_id: 'vce_well_tamper_bot'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「枪式」页的下惰层槽, 位于弹丸下方: 容量 2600 mL 的惰层容器, 拖入液体容器倒入铀-235 占铀总量<0.5% 的尾料/贫铀(按 52 mL/kg 折算, 满槽 50 kg), 拖入空容器倒回; 提示显示「贫铀：x / 50 kg」, 液体铀-235 过高或含杂质时提示无法作为贫铀惰层, 其它液体不计入惰层质量。'
    source: '据 AssemblyBench.cs:350,570-589,1103,2361-2365;AssemblyWellTransferPatch.cs:13-49;zh.csv:794,803,812-813'
  - type: 'drag-target'
    text: '也可把带 INGOT_PURITY_TAG 的自有金属锭直接拖进槽里(槽内必须没有液体): 每锭按 1 kg、最多 10 块, 放入后金属锭消失并记录纯度; 槽中有锭时不能再倒液体, 点「取锭」按后进先出退回原纯度金属锭, 背包已满时退不出的会被销毁。'
    source: '据 AssemblyBench.cs:1484-1531,1533-1587,1228-1237;AssemblyIngotWellPatch.cs:20-26;AssemblyWellTransferPatch.cs:25-31;zh.csv:803,819,825-826,873,876'
  - type: 'process'
    text: '与上惰层槽的数值相加后计入枪式 K 值: 金属锭按 min(锭数/20,1) 最多减 10% 临界, 贫铀按 min(duKg/100,1) 对铀/钚临界分别最多减 61.538%/40%, 共同把铀 52 kg、钚 10 kg 的基准临界最多压到 5%; 惰层质量 = min(100,duKg)+min(20,锭数)×1 kg, 用于延长维持时间(每 kg +0.05 μs); 同一槽装了锭就不再计该槽贫铀, 装配枪式装置时槽内装料清空归零。'
    source: '据 AssemblyBench.cs:617-631,653,676,868-893,2117-2122,2187-2196;zh.csv:699'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化与每秒补齐时自动把下惰层凹槽放进「枪式」页的下惰层槽, 凹槽不可取出; 它与上惰层凹槽分别读取后相加, 合计最多按 20 锭/100 kg 贫铀计算。(据 AssemblyBench.cs:350,1248-1267,1284-1354;AssemblyBenchOwnershipPatch.cs:12-27)'
related:
  - 'vce_well_tamper_top'
  - 'vce_well_slug'
  - 'vce_well_target'
  - 'vce_well_tamper_ring'
  - 'vce_assembly_bench'
  - 'vce_device_gun'
  - 'vce.gun_device_notes'
notes: '价格 0, 占 2×1; TOOL; 容量 2600 mL(50 kg 贫铀), 最多 10 块金属锭; 只用于「枪式」页, 与上惰层槽成对且两项合计后封顶 20 锭/100 kg; 槽面填充图随液位或锭数变化。(据 AssemblyBench.cs:350,1381-1414,1738-1790)'
---
