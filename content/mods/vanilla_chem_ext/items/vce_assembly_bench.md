---
item_id: 'vce_assembly_bench'
mod: 'vanilla_chem_ext'
usage:
  - type: 'use'
    text: '双击打开: 三个页签「枪式」「内爆-助爆式」「泰勒–乌拉姆式」, 每页自带对应凹槽(自动补入, 槽里的凹槽取不出来), 底部有计算器与装配按钮, 右侧为 4×5 成品输出格; 面板实时显示当前构型的 K 值、预计当量、质量比、临界质量、维持时间与分项拆解。'
    source: '据 AssemblyBench.cs:1097-1189,1223-1227,1248-1267,1307-1321;zh.csv:780-781,820-846'
  - type: 'craft'
    text: '向凹槽拖入液体容器即倒入, 拖入空容器可把槽内液体倒回; 惰层槽还收带 INGOT_PURITY_TAG 的金属锭(每锭 1 kg), 装满后可用「取锭」退回。枪式页另收炸药捆与硝化棉, 内爆页另收 4 节至少 100 kJ 的电池与 HMX/TNT 混合液, 泰勒–乌拉姆页只收一枚内爆式装置作初级。点「装配」会消耗对应页的全部装料并在输出格生成装置; K<1 的枪式/内爆仍可装配但预计当量为 0(哑火), 泰勒–乌拉姆次级 K<1 时只保留初级当量。'
    source: '据 AssemblyBench.cs:1202-1212,1484-1587,2066-2164,2268-2288;AssemblyWellTransferPatch.cs:21-41;zh.csv:845-848'
  - type: 'limit'
    text: '各凹槽有容量与质量上限: 弹丸/靶块各 3120 mL(最多 60 kg)、上/下惰层各 2600 mL 与 10 锭、惰层环/次级惰层各 5200 mL 与 20 锭/100 kg、弹芯 1200 mL 与 20 kg、点火器 150 mL 与 2 kg、聚变燃料 15 L 与 1500 kg、火花塞 1100 mL 与 20 kg; 惰层槽已装金属锭时不能再倒液体, 会提示先取锭清空。'
    source: '据 AssemblyBench.cs:345-358,1484-1500;AssemblyWellTransferPatch.cs:25-31;zh.csv:809-819'
  - type: 'use'
    text: '点「计算器」打开装配台计算器: 按当前台面预填各页参数(燃料质量、丰度/钚-240、惰层类型与比例、发射药/透镜充足率、弹芯助爆比例、初级 K 值与当量), 可拖动滑块试算并看预计当量随燃料质量变化的曲线, 不会改动台面上的材料。'
    source: '据 AssemblyBench.cs:933-1061,1219-1222;AssemblyCalculator.cs:79-180,388-515;zh.csv:877-903'
sources:
  - source: '革命军供货（首次）'
    detail: '革命军联络人首次供货时免费送出 machine_bay, 里面附一台激光同位素分离机与一台核装置装配台, 同时免费给一张枪式装置装配规程; 这是正常玩法里装配台唯一的来源。(据 RevRadical.cs:412-441,626-679,1121-1142)'
related:
  - 'vce_isotope_separator'
  - 'vce_device_gun'
  - 'vce_device_implosion'
  - 'vce_device_thermo'
  - 'vce_well_slug'
  - 'vce.gun_device_notes'
notes: '价格 2500, 占 4×6; MACHINE; 自带 11 个不可取出的部件凹槽(枪式 4 个、内爆 4 个、泰勒–乌拉姆 3 个), 输出格 4×5; 所属凹槽随装配台归属同步所有权; 正常玩法没有购买或制造配方。(据 AssemblyBench.cs:1184-1212,1307-1370;AssemblyBenchOwnershipPatch.cs:12-27;zh.csv:820-821)'
---
