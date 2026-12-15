---
item_id: 'vce_well_tamper_ring'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「内爆-助爆式」页唯一的惰层槽: 容量 5200 mL, 拖入液体容器倒入尾料/贫铀(铀-235 占铀总量<0.5%, 按 52 mL/kg 折算, 满槽 100 kg), 拖入空容器可把槽内液体倒回; 也可把带 INGOT_PURITY_TAG 的自有金属锭拖进槽里(每锭 1 kg, 最多 20 块, 槽内需无液体), 放入后锭会消失并记下纯度, 点「取锭」按后进先出退回, 背包满时退不出的销毁。'
    source: '据 AssemblyBench.cs:351,570-589,1120,1484-1587,1238-1242;AssemblyWellTransferPatch.cs:13-49,25-31;AssemblyIngotWellPatch.cs:20-26;zh.csv:795,803,819,825-826,873,876'
  - type: 'process'
    text: '贫铀与金属锭降低内爆构型弹芯+点火器合并燃料的临界质量: 金属锭最多按 20 块线性减 10%, 贫铀最多按 100 kg 线性对铀/钚分别减 61.538%/40%, 合计后铀 52 kg、钚 10 kg 基准最多压到 5%; 惰层质量 = min(100,duKg)+min(20,锭数)×1 kg, 计入内爆 K 值所需的质量比并按每 kg +0.05 μs 延长维持时间; 槽内装了锭就不再计该槽的贫铀, 装配内爆或助爆装置时槽内装料清空归零。'
    source: '据 AssemblyBench.cs:617-631,653,710-752,899,2132-2137,2187-2196;zh.csv:699,706'
  - type: 'limit'
    text: '提示栏显示「金属锭：N / 20 块」或「贫铀：x / 100 kg」, 液体不合格时提示含过高铀-235 或杂质、无法作为贫铀惰层; 判定与枪式的上下惰层槽、泰勒–乌拉姆式的次级惰层槽共用同一套规则。'
    source: '据 AssemblyBench.cs:351,570-589,2361-2365;zh.csv:803,809,812-813'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化与每秒补齐时自动把惰层环凹槽放进「内爆-助爆式」页的惰层槽, 凹槽不可取出; 它随装配台来自革命军首次供货的 machine_bay。(据 AssemblyBench.cs:351,1248-1267,1284-1354;RevRadical.cs:1121-1142)'
related:
  - 'vce_well_tamper_sec'
  - 'vce_well_lens'
  - 'vce_well_core'
  - 'vce_well_initiator'
  - 'vce_assembly_bench'
  - 'vce_device_implosion'
  - 'vce.implosion_device_notes'
notes: '价格 0, 占 2×2; TOOL; 容量 5200 mL(100 kg 贫铀), 最多 20 块金属锭; 只用于「内爆-助爆式」页, 是该构型唯一的惰层槽; 槽面填充图随液位或锭数变化。(据 AssemblyBench.cs:351,1381-1414,1738-1790)'
---
