---
title: '水塔产水与工作区（600L、共享空气与线性产水）'
mod: watertower
---
*适用版本：Water Tower（watertower）v1.0.3*

水塔是一台「替机器收水」的机器：工作区里的集水器与净水器照常耗电工作，只要机器身上没有储水容器，产物就被塔接进那只 600 L 的蓄水箱；夜里结算，白天在取水槽接水。产水算法有一个开关：默认沿用正式版的共享空气折算，也可以切回旧版的线性产水。

## 怎么拿到一座水塔

- 只走博士柜台：第 15 天起，博士到店摆发明家货架时才有机会上架。天数不到会直接跳过（据 JacksonSell.cs:35-38）。
- 每次最多上架一台：名下已有的水塔数量达到设置里的上限就不再上架（据 JacksonSell.cs:40-45、79）。
- 上架前会把塔的蓄水箱和便签补齐、刷新一次状态文字，缺件只记告警、照样上架（据 JacksonSell.cs:54-78、88-91）。
- 目标价 1000，实际写入物品的价值按难度里的发明家加价率折算：`1000 × 100 / (100 + inventorMarkup)`；难度数据读不到时按 1000 记（据 WaterTowerWindow.cs:149-171、WaterTowerConfig.cs:121）。
- 买下之后当场补所有权并登记进塔表；补不上就等下一轮刷新再试（据 JacksonSell.cs:93-124）。
- 可购上限默认 1，可调 1 到 5。调低上限不会回收已经买下的塔，只是不再上架新的（据 WaterTowerConfig.cs:181-191、236-240）。
- 占地 3×4 格，物品类型是 `MACHINE`，带塔家族标签与系统标签（据 WaterTowerConfig.cs:17-19、WaterTowerWindow.cs:123-129、1618-1629）。

## 窗口与工作区

建塔时一次性搭出整个窗口：最上面是工作区标签加一块 16×18 的工作区，下面是蓄水箱、取水槽、便签和 3 个过滤器槽，右侧是「取水」按钮（据 WaterTowerWindow.cs:20-140）。

| 部件 | 格数/数量 | 作用 | 来源 |
| --- | --- | --- | --- |
| 工作区 | 16×18 | 放集水器、净水器、供电设备 | 据 WaterTowerConfig.cs:21-23、WaterTowerWindow.cs:37-43 |
| 蓄水箱槽 | 1 | 锁死塔内的 600 L 容器 | 据 WaterTowerWindow.cs:222-229、269-306 |
| 取水槽 | 1 | 放要接水的容器 | 据 WaterTowerWindow.cs:1433-1441 |
| 过滤器槽 | 3 | 按槽位顺序过原版滤芯 | 据 WaterTowerConfig.cs:101-105 |
| 取水按钮 | 1 | 把箱里的水搬进取水槽的容器 | 据 WaterTowerWindow.cs:1447-1455、1497-1566 |

工作区按标签放行，而且只放已拥有的东西：带 `MACHINE` 标签的机器、带 `CONTAINER_TAG` 的容器，以及带水塔三种分区标签的机器（据 WaterTowerWindow.cs:1606-1614、WaterTowerConfig.cs:87-99）。

三种分区标签是这样贴的：集水器贴集水标签，净水器贴净化标签，能量阵列和充能器贴供电标签；打上标签后它们才算数（据 ZoneTagger.cs:140-180、WaterTowerConfig.cs:89-95）。电流电池（普通、扩展、增殖三种）身上的水塔分区标签会被主动剥掉，免得电池靠标签混进工作区（据 ZoneTagger.cs:155-158、182-192、WaterTowerConfig.cs:97）。

机器必须上电：每晚结算时逐台读电池槽，没有电池、电量不够抽本次耗电，都会记一条「未产原因」并跳过这一台（据 NightSettlement.cs:1029-1053）。

## 一夜之间发生什么

夜里跑一遍结算，白天只是取水：

| 阶段 | 发生了什么 | 来源 |
| --- | --- | --- |
| 1. 记台数 | `EndNight` 之前先把「全场运行中的集水器台数」拍一张快照 | 据 WaterTowerEndNightPatch.cs:6-10、NightSettlement.cs:456-467 |
| 2. 扫描 | 刷新塔表、维护槽锁，塔还在不在、蓄水箱还在不在槽里都在这时核对 | 据 NightSettlement.cs:113-198 |
| 3. 补产 | 工作区里每台没有容器的集水器产一次水，直接倒进塔 | 据 NightSettlement.cs:657-719 |
| 4. 过滤 | 每倒一次都让 3 个槽依次过一遍 | 据 NightSettlement.cs:1123-1140、1221-1307 |
| 5. 净化 | 工作区里每台没有容器的净水器把箱里的水净化一遍 | 据 NightSettlement.cs:1349-1389 |
| 6. 刷新 | 状态文字、水箱贴图、便签一起更新 | 据 NightSettlement.cs:265-281 |

几条硬规则：

- 每轮结算有 3 秒节流，`EndNight` 重复触发也不会把同一晚算两遍（据 NightSettlement.cs:70、100-110）。
- 只有蓄水箱还在槽里的塔才结算；箱子被拿走、塔被拆，这一晚直接跳过（据 NightSettlement.cs:143-148、245、TowerRegistry.cs:249-268）。
- 一台机器里只要放着储水容器，这一台就交给原版结算，塔不接管、也不重复加水（据 NightSettlement.cs:690-694、1366-1370）。
- 结算期间会临时把电流转换器的夜间标记 `CurrentConverterHelper.isNightCycle` 置真，让机器按夜间口径取电，结算完再还原（据 NightSettlement.cs:1584-1640）。这也是电流转换器在本 mod 里唯一被直接用到的地方。
- 一圈最多按 64 台机器算（据 WaterTowerConfig.cs:113）。

## 产水算法：共享空气与线性

开关是模组设置里的 `IMBA`，取值 0 或 1，默认 0（据 WaterTowerConfig.cs:157-167、225-230）。

`IMBA=0`（共享空气，默认）：

- 先取这台集水器的原版产量 `MachineMoistureFarm.GetOutputVolume` 和水质，再调用原版的 `MachineMoistureFarm.ApplySharedAir(产量, 台数)` 折算（据 NightSettlement.cs:1054-1060）。
- 折算系数由原版方法决定，本 mod 不改它；台数越多，每台分到的越少（据 NightSettlement.cs:1059、Localization/zh.csv 的 `config.imba.tooltip`）。
- 台数的口径是「全场」：先用原版 `CountRunningFarms` 数一遍正在运行的集水器，再把水塔里那些没有容器、电也够跑的集水器补进去，最后至少按 1 台算（据 NightSettlement.cs:507-555）。
- 台数在 `EndNight` 之前那一刻拍快照，整晚用同一份；快照取不到才临时现数（据 NightSettlement.cs:456-480）。
- 台数只数「能跑的」：坏机器、没归属、没有电池、抽不出电的集水器不计入（据 NightSettlement.cs:557-597）。

`IMBA=1`（线性产水）：

- 跳过折算，每台集水器都按 `GetOutputVolume` 全额倒进塔（据 NightSettlement.cs:1057-1060、229）。
- 这是旧版行为，给「塔外农场一多、塔里的机器就几乎不产水」的存档用。
- 切换只影响之后的生产，随时可改，不必读档（据 Localization/zh.csv 的 `config.imba.tooltip`）。

两条路径都不影响净水器：净化走的是单独一条路径，没有读 `Imba`，净化顺序始终按正式版（据 NightSettlement.cs:1349-1389）。

## 600L 蓄水箱

- 建塔时直接造一只 `watertower_tank`：容量 600000（游戏里显示 600 L），带液体容器标签，贴图借原版 `Items/water_container4/xl`（据 WaterTowerItemFactory.cs:108-124、WaterTowerConfig.cs:15、141-143）。
- 塔的物品说明就是这只箱子的状态：`蓄水箱：X L / Y L`，随水量刷新（据 WaterTowerConfig.cs:261-266、WaterTowerWindow.cs:149-153）。
- 箱子锁在槽里，但可以右键装备到身上当水容器用；装备走之后它就不在槽里，那一晚这座塔会被跳过，放回去才恢复（据 NightSettlement.cs:245、TowerRegistry.cs:249-268）。
- 把箱子从塔上拖到排水口可以整箱倒掉；拖到水龙头可以按当天水龙头的水质加水，前提是 `RUSTWATER_TAP` 或 `GUTTERFLOW_TAP` 已解锁，否则不加水只记一条原因（据 TowerDragPour.cs:250-270、342-375）。

## 取水与拖放

- 「取水」按钮：取水槽里放一只已拥有的容器，箱里有水、容器有余量，就按两者中小的那份搬（据 WaterTowerWindow.cs:1497-1566）。
- 0.35 秒内的重复点击只算一次，防止手快搬两遍（据 WaterTowerWindow.cs:1464-1475）。
- 默认（`FILL_FIRST=0`）把容器拖到塔身上等于「放进塔」；打开「水瓶优先接水而非放入」之后，拖水瓶到塔上改成先从箱里接水，容器留在原处（据 WaterTowerConfig.cs:231-235、TowerDragPour.cs:112-190、275-330）。

## 过滤器

- 3 个槽，按槽位顺序依次过；只认原版 5 种滤芯：`water_filter`、`water_filter_adv`、`uv_filter`、`kotton_fabric`、`hydroreed_filter`（据 WaterTowerConfig.cs:57、101-105、NightSettlement.cs:1270-1278）。
- 每倒一次水、每净化一次都会过一遍滤芯，滤芯耐久按原版消耗（据 NightSettlement.cs:1138、1276、1289-1295）。
- 某一槽滤芯耐久耗尽后，这一槽按原版行为「原样通过」，其余槽照常工作，换新滤芯即恢复（据 NightSettlement.cs:1192-1218）。
- 过滤后总水量应随被削掉的成分一起下降；不降反升会记一条校验错误，说明写回没落地（据 NightSettlement.cs:1296-1302）。

## 涡轮加速器

- 基础、高级、超科技三档涡轮的动作会被后处理接管（据 WaterTowerTurboPatches.cs:67-87）。
- 涡轮用在塔内「没有容器」的集水器或净水器上时，塔立刻替它补跑一轮：集水器往塔里再产一次，净水器就地再净化一次（据 NightSettlement.cs:1458-1532）。
- 有容器的机器不接管，仍由原版处理（据 NightSettlement.cs:1480-1483）。
- 补丁装不上（游戏改了方法签名之类）就退回原版行为，塔内机器不再即时结算，只留一条告警（据 WaterTowerTurboPatches.cs:62-65）。

## 20L 大水箱与电流转换器

- 正式版新增的 20L 大水箱是一只普通液体容器：放进取水槽就是接水容器；放进集水器或净水器就会截留这一台的产物，塔不再接管（据 NightSettlement.cs:690-694、721-759）。
- 电流转换器不参与产水，只在结算时被借用它的夜间标记，让机器按夜间口径取电（据 NightSettlement.cs:1584-1622）。

## 数值一览

| 数值 | 默认 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 蓄水箱容量 | 600 L（600000） | 否 | 据 WaterTowerConfig.cs:15、WaterTowerItemFactory.cs:116 |
| 工作区 | 16×18 | 否 | 据 WaterTowerConfig.cs:21-23 |
| 塔占地 | 3×4 | 否 | 据 WaterTowerConfig.cs:17-19、WaterTowerWindow.cs:1618-1629 |
| 过滤器槽 | 3 | 否 | 据 WaterTowerConfig.cs:101 |
| 目标价 | 1000 | 否（受难度加价影响） | 据 WaterTowerConfig.cs:121、WaterTowerWindow.cs:156-171 |
| 开卖天数 | 第 15 天 | 否 | 据 WaterTowerConfig.cs:153、JacksonSell.cs:35 |
| 可购上限 | 1 | 是，1 到 5 | 据 WaterTowerConfig.cs:181-191、236 |
| 产水算法 | 0 共享空气 | 是，0 或 1 | 据 WaterTowerConfig.cs:157-167、225 |
| 拖放优先接水 | 关 | 是，0 或 1 | 据 WaterTowerConfig.cs:169-179、231 |
| 结算节流 | 3 秒 | 否 | 据 NightSettlement.cs:70 |
| 单轮最多机器 | 64 台 | 否 | 据 WaterTowerConfig.cs:113 |

## 已知边界

- 塔只是「收水的容器」，不产水也不发电；工作区里没有集水器，就一晚都没有补产（据 NightSettlement.cs:664-668）。
- 共享空气的台数算的是全场，不是只算塔里：塔外农场越多，塔里的每台分得越少，除非切成线性（据 NightSettlement.cs:507-555）。
- 已买下的塔不会因为调低上限被回收，只是不再上架（据 WaterTowerConfig.cs:236-240）。
- 塔家族标签让各类水塔 mod 能被同一套逻辑认出来，但本 mod 只登记、只结算自己那种 `watertower`（据 WaterTowerConfig.cs:67-71、TowerRegistry.cs:452-465）。

## 相关页面

- [水塔（Water Tower）](../mods/watertower.html) —— mod 导航页，物品与版本说明从这里进。
- [水塔 Plus：固定的店铺水塔](watertowerplus-shop-tower.html) —— 同作者的另一座塔，靠人脉解锁、装在店铺场景里、不占店内空间。
- [生产与经营](../sections/production-extensions.html) —— 本 mod 所在的分区。
