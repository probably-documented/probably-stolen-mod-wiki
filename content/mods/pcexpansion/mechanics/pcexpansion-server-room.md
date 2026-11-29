---
title: '机房：矿机、服务器租约与币市经营'
mod: pcexpansion
---

*适用版本：深空装机（pcexpansion）v1.5.5*

机房是深空装机的长期经营模块：工作间墙上的钥匙通到这里，控制电脑负责启用与扩建，机位上架矿机与服务器，夜里按现金排机挖币，白天再用币市、租约和账本把收益落袋。

## 触发条件

- 入口：工作间墙上有一把机房钥匙，点它进入机房；机房内的控制电脑是总入口，左侧出口回工作间（据 WorkroomView.cs:827、zh.csv:1090-1091）。
- 启用：机房默认未启用，只能在预览里看位置；启用要付 120 C，包含控制电脑、一个机位和初始供电散热（据 zh.csv:1122、ServerRoomState.cs:233、ServerRoomState.cs:431-445）。
- 机位与档位：启用后有 1 个机位、只能上 T1 设备；每完成一阶段扩建，机位增加、可上档位加一，满级十机位、T5（据 ServerRoomState.cs:411-429、zh.csv:1140）。
- 上架来源：机箱与配件必须是来自工作间或储存箱的单件；显卡、CPU、内存只收完好件，损坏件不能安装（据 ServerRoomRackRules.cs:108-136、ServerRoomRackRules.cs:225-240、zh.csv:1240）。
- 机型配件：矿机只装显卡，服务器只装 CPU 与内存；矿机箱自带主板、电源与散热，服务器箱另装 CPU 与内存即可（据 zh.csv:1240、ServerRoomMachineCatalog.cs:63-75）。
- 运行前提：矿机要有至少一张显存达标的完好显卡，服务器要有 CPU 加内存；坏件、缺件、显存不足都会让该台停机，且不计该台电费（据 ServerRoomMiningModel.cs:177-237、ServerRoomCapacity.cs:249-256）。
- 现金前提：每晚先扣店铺原生夜费，再按剩余现金逐台排机；现金不够的那台跳过，后面的小机器仍会尝试（据 zh.csv:831、ServerRoomEconomy.cs:320-325）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 启用机房 | 付 120 C，得到控制电脑、1 个机位与初始容量 | 启用前不能上架（据 ServerRoomState.cs:431-445） |
| 2. 扩建 | 每个阶段分别买供电与散热，两项都买齐才进入下一阶段 | 每阶段两项各付一次该阶段价格（据 ServerRoomState.cs:447-478） |
| 3. 订购与上架 | 在控制电脑向洛夕订机箱与配件，次日到店付款；机箱上架后再装显卡或 CPU、内存 | 订单不预付，柜台摆不下会次日重带（据 zh.csv:1113、zh.csv:1240） |
| 4. 配置 | 逐台选币种、节能／标准／超频与运行优先级，矿池在矿业信息里按币种另设 | 容量不足时可开自动降档（据 ServerRoomEconomy.cs:438-490、zh.csv:887） |
| 5. 夜间结算 | 夜里先付矿机费用再产币，产出进钱包；随后按自动出售策略尝试卖币 | 明早到账的币付不了今晚电费（据 zh.csv:352-355、zh.csv:395-397） |
| 6. 保养 | 维护低于 60 预警、低于 30 禁超频、归零停机；停机后花零件与服务费恢复 100 | 保养不修坏显卡，也不重置箱体身份（据 ServerRoomEconomy.cs:510-530、zh.csv:873） |
| 7. 服务器出租 | 服务器签 3／5／7 日租约，签约当天一次拿到净租金，租期内配置锁定 | 租约先占供电与散热容量（据 ServerRoomEconomy.cs:532-640） |
| 8. 币市交易 | 参考价只用于估值，实际成交受当日深度与累计净买卖影响 | 买卖各收 1% 手续费（据 ServerRoomTradeMath.cs:57-71、zh.csv:388-390） |
| 9. 账本 | 生产、现金与持仓分栏，明细保留 90 日 | 预收租金不等于已履约收入（据 zh.csv:850-859） |

规则要点：

- 机位数量按「供电与散热都买齐的阶段数」开放：0／1／2／3／4／5 阶段对应 1／2／4／6／8／10 个机位；可上档位是阶段数加一，封顶 T5（据 ServerRoomState.cs:239、ServerRoomState.cs:411-429）。
- 供电上限为 120／400／1600／4200／11000／14000 W，散热上限为 100／350／1400／3700／10000／12500 W；容量判定要求「设备瓦数 ×1.15 不超过供电上限」，同时设备瓦数不超过散热上限（据 ServerRoomEconomy.cs:212-245）。
- 矿机槽位按档位为 1／2／3／4／6 张显卡，服务器为 1／1／2／3／4 个 CPU 与 2／4／6／8／12 个内存；博士原作与量产型都是十卡、占一个机位，但免占供电与散热容量（据 ServerRoomMachineCatalog.cs:63-78、zh.csv:368）。
- 币种只影响算力公式、显存门槛与基础价：锚点与奇点看核心算力，矩阵与脉冲看显存带宽，星核看大显存；显存不能跨卡合并（据 ServerRoomMiningModel.cs:98-120、ServerRoomMiningModel.cs:163-231、zh.csv:360）。
- 每晚产量按「有效算力 × 算法系数 × 2.5 ÷（基础价 × 难度）」折算，再乘矿池系数；稳收池乘 0.98，浮动池乘 0.995 再乘当日幸运 0.70–1.30（据 ServerRoomMiningModel.cs:248-281）。
- 阵列协处理卡每张占一个槽，不产算力也不计瓦数，但把同机合格显卡的总算力每张加 25%，按张数累加（据 ServerRoomMiningModel.cs:122-124、ServerRoomMiningModel.cs:200-235）。
- 拒绝率按模式为 0.2%／0.5%／2%，维护低于 30 时再加 3 个百分点；有效算力要扣掉这部分损失（据 ServerRoomMiningModel.cs:114-157、ServerRoomMiningModel.cs:236）。
- 电价按「瓦数 ÷ 1000 × 40 C × 1.15 冷却 × 当日电价系数」向上取整；系数由事件在 0.85–1.15 之间浮动，持续 3–5 天（据 ServerRoomMiningModel.cs:292-299、ServerRoomNetworkModel.cs:156-160、ServerRoomNetworkModel.cs:224-238）。
- 难度每 4／4／5／2／3 天调整一次，新难度是近期算力历史的几何平均，并夹在旧难度的 0.75–1.35 倍之间（据 ServerRoomNetworkModel.cs:70-78、ServerRoomNetworkModel.cs:211-222）。
- 行情每天只前进一天：普通上涨概率 2.5%–11%，极端事件概率 1%–4%，单次跳变 15%–60%；不能回退或补抽未知历史（据 ServerRoomMarket.cs:36-54、ServerRoomMarket.cs:130-181）。
- 维护值每夜按 0.6／1／2 点下降（节能／标准／超频）；服务费 5／8／12／18／25 C，另加电子零件 1／1／2／2／3 份，材料从工作间与储存箱统一扣（据 ServerRoomMiningModel.cs:110-116、ServerRoomEconomy.cs:216-260）。
- 租约毛租金 =「服务器有效算力 × 2.5 × 天数 ×（1 + 加成）」，加成三日 0%、五日 3%、七日 5%；再扣签约日电价算出的全期电费，净额向下取整且必须大于 0（据 ServerRoomLeaseContract.cs:9-33、ServerRoomEconomy.cs:567-572）。
- 服务器有效算力是「配件算力之和 × min(已装内存 ÷ 配置所需内存, 1)」，所以内存不配满会按比例掉算力（据 ServerRoomCapacity.cs:249-256）。
- 交易深度按币种为 100000／80000／50000／30000／20000 C，单笔步长 0.0001 枚，钱包保留到 0.000001 枚；买入整笔向上取整、卖出向下取整，卖出净额不足 1 C 拒绝成交（据 ServerRoomTradeMath.cs:57、zh.csv:389-390）。
- 自动出售有三档：留币、支付运营（按币序补未来三夜已知电费预算）、固定比例（以上一夜新产量为上限，每档 10%）；最低净价按整笔净到账 ÷ 数量判断（据 zh.csv:395-397、zh.csv:899-911）。
- 订购每天刷新 10 个 T1–T4 型号，未购买订单上限 3 单；完成洛夕剧情后上限加到 5 单，并且第 45 天起可订 T5 指定型号（据 ServerOrderCatalog.cs:20-30、ServerOrderRules.cs:102-104、ServerOrdersRuntime.cs:421、ServerOrderAdapter.cs:147-153）。
- 卖服务器给收购商是另一条交易，按收购规则结算，不会保留租约（据 zh.csv:383）。

## 数值一览

机房容量与扩建（据 ServerRoomState.cs:233-239、ServerRoomEconomy.cs:212-218）：

| 阶段 | 机位 | 可上档位 | 供电上限 | 散热上限 | 每项升级价 |
| --- | --- | --- | --- | --- | --- |
| 0（刚启用） | 1 | T1 | 120 W | 100 W | 150 C |
| 1 | 2 | T2 | 400 W | 350 W | 450 C |
| 2 | 4 | T3 | 1600 W | 1400 W | 1100 C |
| 3 | 6 | T4 | 4200 W | 3700 W | 2300 C |
| 4 | 8 | T5 | 11000 W | 10000 W | 4000 C |
| 5 | 10 | T5 | 14000 W | 12500 W | 已满 |

> 供电与散热分开购买：每个阶段两项各付一次该阶段的价格，两项都买齐才推进到下一阶段（据 ServerRoomState.cs:447-478、ServerRoomState.cs:406-409）。

五币参数（据 ServerRoomState.cs:241、ServerRoomMarket.cs:34、ServerRoomMiningModel.cs:98-120、ServerRoomNetworkModel.cs:70）：

| 币种 | 基础价 | 每卡显存门槛 | 算力基准 | 算法系数 | 难度调整周期 |
| --- | --- | --- | --- | --- | --- |
| 锚点币 | 50 C | 4 GB | 核心算力 10／16／25／39／60 | 1.00 | 4 天 |
| 矩阵币 | 200 C | 8 GB | 带宽算力 14／20／27／36／48 | 0.95 | 4 天 |
| 星核币 | 800 C | 16 GB | 大显存算力 14／23／36／60／95 | 0.65 | 5 天 |
| 脉冲币 | 100 C | 8 GB | 带宽算力 14／20／27／36／48 | 0.95 | 2 天 |
| 奇点币 | 1500 C | 4 GB | 核心算力 10／16／25／39／60 | 1.00 | 3 天 |

运行模式（据 ServerRoomMiningModel.cs:110-116、ServerRoomMiningModel.cs:227-237）：

| 模式 | 算力系数 | 用电系数 | 拒绝率 | 每夜磨损 |
| --- | --- | --- | --- | --- |
| 节能 | 0.82 | 0.70 | 0.2% | 0.6 |
| 标准 | 1.00 | 1.00 | 0.5% | 1.0 |
| 超频 | 1.12 | 1.35 | 2% | 2.0 |

矿机与服务器的功耗与容量（据 ServerRoomCapacity.cs:181-193、ServerRoomMiningModel.cs:98-108、ServerRoomMachineCatalog.cs:63-75）：

| 项 | T1 | T2 | T3 | T4 | T5 |
| --- | --- | --- | --- | --- | --- |
| 单卡核心算力（锚点／奇点） | 10 | 16 | 25 | 39 | 60 |
| 单卡功耗 | 45 W | 65 W | 95 W | 135 W | 190 W |
| 箱体功耗 | 12 W | 18 W | 25 W | 32 W | 45 W |
| 矿机显卡位 | 1 | 2 | 3 | 4 | 6 |
| 服务器 CPU 位 | 1 | 1 | 2 | 3 | 4 |
| 服务器内存位 | 2 | 4 | 6 | 8 | 12 |
| CPU 所需内存 | 8 GB | 16 GB | 32 GB | 48 GB | 64 GB |

租约与保养（据 ServerRoomLeaseContract.cs:9-33、ServerRoomEconomy.cs:216-260、zh.csv:381-383）：

| 项 | 值 | 来源 |
| --- | --- | --- |
| 租期 | 3／5／7 日 | 据 ServerRoomLeaseContract.cs:24-33 |
| 租期加成 | 0%／3%／5% | 据 ServerRoomLeaseContract.cs:24-33 |
| 日租金 | `有效算力 × 2.5 ×（1+加成）` | 据 ServerRoomLeaseContract.cs:9-12 |
| 预扣电费 | 签约日电价算出的日运行费 × 天数 | 据 ServerRoomLeaseContract.cs:82-86 |
| 净到账 | 毛租金减预扣电费，向下取整 | 据 ServerRoomLeaseContract.cs:85 |
| 保养服务费 T1–T5 | 5／8／12／18／25 C | 据 ServerRoomEconomy.cs:216 |
| 保养材料 T1–T5 | 电子零件 1／1／2／2／3 份 | 据 ServerRoomEconomy.cs:218 |
| 维护预警／禁超频／停机 | 60／30／0 | 据 zh.csv:376 |

交易与订单（据 ServerRoomTradeMath.cs:57-71、ServerOrderCatalog.cs:20-45）：

| 项 | 值 | 来源 |
| --- | --- | --- |
| 手续费 | 买卖各 1% | 据 ServerRoomTradeMath.cs:64-71 |
| 每日深度 | 100000／80000／50000／30000／20000 C | 据 ServerRoomTradeMath.cs:57 |
| 数量步长 | 0.0001 枚 | 据 zh.csv:390 |
| 订单上限 | 3 单，洛夕剧情后 5 单 | 据 ServerOrderRules.cs:102-104、ServerOrdersRuntime.cs:421 |
| 每日配件目录 | 10 个 T1–T4 型号 | 据 ServerOrderCatalog.cs:20、ServerOrderCatalog.cs:95-114 |
| T5 定向单开放日 | 第 45 天，且需先完成洛夕剧情 | 据 ServerOrderCatalog.cs:22、ServerOrderAdapter.cs:147-153 |
| 设备预订价 | 批量拆修机 120 C、深度拆解模组 300 C、扫描仪 1200 C、成型机 1600 C、加工机 2000 C、封装机 3000 C | 据 ServerOrderCatalog.cs:33-45 |

> 电价系数、难度与行情都只按已知数据向前推进，面板上的参考收益不是承诺（据 ServerRoomNetworkModel.cs:80-117、zh.csv:831）。

## 相关物品

- [[pcrepair.server_handbook]] —— 机房经营手册，从第一台矿机到租约、币市与账本。
- [[pcrepair.mining_case_t1]] —— 矿机箱，档位决定显卡位与箱体功耗。
- [[pcrepair.server_case_t1]] —— 服务器箱，装 CPU 与内存后按配置算力出租。
- [[pcrepair.array_coprocessor]] —— 每张占一槽，给同机显卡总算力加 25%。
- [[pcrepair.doctor_machine_production]] —— 量产型博士矿机，十卡位且免占供电散热容量。
- [[pcrepair.material_supply_crate]] —— 供货箱，开箱后材料进工作间储存箱。

## 相关页面

- [工作间与维修](pcexpansion-workroom.html) —— 矿机与服务器要的显卡、CPU、内存都在工作间装配与维修。
- [收藏室与江白剧情](pcexpansion-collection.html) —— 部分藏品能直接改机房容量、租约收入与矿机算力。
- [深空装机](../mods/pcexpansion.html) —— mod 导航页，物品总览与版本说明从这里进。
- [生产与经营](../sections/production-extensions.html) —— 经营向模组的分区页。
