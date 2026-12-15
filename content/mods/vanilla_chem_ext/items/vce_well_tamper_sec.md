---
item_id: 'vce_well_tamper_sec'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '核装置装配台「泰勒–乌拉姆式」页的次级惰层槽: 容量 5200 mL 的惰层容器, 拖入液体容器倒入尾料/贫铀(铀-235 占铀总量<0.5%, 按 52 mL/kg 折算, 满槽 100 kg), 拖入空容器把液体倒回; 或把带 INGOT_PURITY_TAG 的自有金属锭直接拖进槽里(每锭 1 kg, 最多 20 块, 槽内需无液体), 点「取锭」按后进先出退回金属锭, 背包满时退不出的销毁。'
    source: '据 AssemblyBench.cs:355,570-589,1151,1484-1587,1243-1247;AssemblyWellTransferPatch.cs:13-49,25-31;AssemblyIngotWellPatch.cs:20-26;zh.csv:799,803,819,825-826,873,876'
  - type: 'process'
    text: '次级惰层只影响泰勒–乌拉姆构型的次级: 贫铀/金属锭按与其他惰层槽相同的公式压低火花塞的临界质量(带惰层的铀 52 kg、钚 10 kg 基准临界再除以 4, 即辐射内爆自带 2 倍压缩), 惰层质量 = min(100,duKg)+min(20,锭数)×1 kg 计入维持时间(每 kg +0.05 μs), 次级当量公式的维持时间 = 0.01×(min(1500,聚变燃料kg)+火花塞kg)+0.05×惰层kg; 同一槽装了锭就不再计该槽贫铀, 装配泰勒–乌拉姆装置时槽内装料清空归零。'
    source: '据 AssemblyBench.cs:617-631,793-833,923,2148-2159,2187-2196;zh.csv:711-712'
  - type: 'limit'
    text: '提示栏显示「金属锭：N / 20 块」或「贫铀：x / 100 kg」, 液体含过高铀-235 或杂质时提示无法作为贫铀惰层; 上限固定 20 锭/100 kg 贫铀, 判定与枪式上下惰层槽、内爆惰层环槽相同。'
    source: '据 AssemblyBench.cs:355,570-589,2361-2365;zh.csv:803,809,812-813'
sources:
  - source: '核装置装配台自带'
    detail: '每台装配台初始化与每秒补齐时自动把次级惰层凹槽放进「泰勒–乌拉姆式」页的次级惰层槽, 凹槽不可取出; 它随装配台来自革命军首次供货的 machine_bay。(据 AssemblyBench.cs:355,1248-1267,1284-1354;RevRadical.cs:1121-1142)'
related:
  - 'vce_well_tamper_ring'
  - 'vce_well_fusion'
  - 'vce_well_sparkplug'
  - 'vce_assembly_bench'
  - 'vce_device_thermo'
  - 'vce.thermo_device_notes'
notes: '价格 0, 占 2×2; TOOL; 容量 5200 mL(100 kg 贫铀), 最多 20 块金属锭; 只用于「泰勒–乌拉姆式」页, 是次级唯一的惰层槽; 槽面填充图随液位或锭数变化。(据 AssemblyBench.cs:355,1381-1414,1738-1790)'
---
