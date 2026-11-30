---
title: '固定水塔与解锁（王尔德人脉、固定安装、与可购买水塔的差别）'
mod: watertowerplus
---
*适用版本：WaterTowerPlus（watertowerplus）v1.0.3*

这座水塔不是买回来自己摆的家具，而是一条人脉条目：拿下它，王尔德就往店里装一台钉死的塔，位置、朝向、占位都不用你操心。装好之后它和可购买的水塔一样有 16×18 工作区、600 L 蓄水箱和 3 个过滤器槽，夜里结算、白天取水；区别在于它固定在店铺场景里、不占店内的货架和地板，也不能被拖走或卖掉。

## 解锁：一条人脉、1000 块

- 条目在 `PlayerStore` 就绪时登记；还没就绪就等读档或新开局再接（据 NetworkUnlock.cs:13-33）。
- 条目 ID 是 `WATERTOWER_PLUS`，价格 1000，分组 `Service`，前置是 `WATER_TRADER`（据 NetworkUnlock.cs:43-50、WaterTowerPlusConfig.cs:130-136）。
- 标题与说明来自本地化：标题「水塔」，说明「王尔德为你的店铺安装水塔，让你能够方便地集中管理水资源相关设备。」（据 Localization/zh.csv 的 `network_upgrade_*`、WaterTowerPlusConfig.cs:178-180）。
- 买下时执行的动作只有一句：把塔装进店铺（`TowerFixture.Ensure("unlock")`）（据 NetworkUnlock.cs:44-47）。
- 没解锁就不装，`Ensure` 第一步就退回（据 TowerFixture.cs:417-429）。
- 旧档兼容：读档后发现条目状态是 0 就改回 1、并把 `WATER_TRADER` 补回前置列表（据 NetworkUnlock.cs:90-124）。

`WATER_TRADER` 是人脉里的前置条目；没有这一条，`WATERTOWER_PLUS` 不会出现在可买列表里（据 WaterTowerPlusConfig.cs:134、NetworkUnlock.cs:47、101-114）。

## 固定塔装在哪

- 塔装在一个场景槽里，挂在一扇透明窗口上；窗口按店铺画面（1080 高为参考）的固定锚点定位，横 158、纵 662（据 TowerFixture.cs:600-616、1405-1423、WaterTowerPlusConfig.cs:140-144）。
- 槽位会补锁，塔本体转赋「不可从库存移出」的委托：鼠标拖不走、也没有卸载入口（据 TowerFixture.cs:492-540、713-714、HarmonyPatches.cs:158-226）。
- 它不在店里的货架或地板上，所以不占你摆放商品的格子；它占的是场景里那一块固定画面（据 TowerFixture.cs:587-616、1382-1403）。
- 离店时窗口和塔一起隐藏，回店再显示；在店外打不开它的窗口（据 TowerFixture.cs:200-320、HarmonyPatches.cs:145-156）。
- 塔体贴图按蓄水箱水位分五档：0 空一档，25%、50%、75% 各一档，再往上一档（据 TowerFixture.cs:992-1037、WaterTowerPlusConfig.cs:176）。
- 塔里的东西仍然是玩家物品：店铺的找物品列表会把塔内的用户物品补进去，水质扫描器也能扫塔里的容器（据 HarmonyPatches.cs:226-244、TowerExposure.cs:114-136）。
- 进店时如果当前场景里还没有塔，会先清一次旧状态再重装（据 HarmonyPatches.cs:128-144）。

## 与可购买水塔的差别

| 维度 | 水塔（watertower） | 水塔 Plus（watertowerplus） |
| --- | --- | --- |
| 获取方式 | 第 15 天起在博士柜台购买 | 人脉里买 `WATERTOWER_PLUS`，前置 `WATER_TRADER` |
| 花费 | 目标价 1000，按难度加价折算 | 解锁价 1000 |
| 位置 | 玩家自己摆，3×4 | 店铺场景固定锚点，不可移动 |
| 占店内空间 | 占 | 不占货架与地板 |
| 数量 | 上限可调 1 到 5 | 一座，固定 |
| 蓄水箱 | 600 L，建塔时生成 | 600 L，随塔生成并可自愈重建 |
| 存档 | 随存档走 | 另有边车文件与读档重建 |
| 塔体 | 3×4 贴图 | 6×8 贴图，五档水位 |
| 工作区 | 16×18 | 16×18 |

（据 WaterTowerConfig.cs:17-19、21-23、121、153、181-191；WaterTowerPlusConfig.cs:34-46、130-148、176）

## 和可购买水塔相同的部分

- 工作区 16×18，放行规则同样是「已拥有的机器与容器 + 分区标签」；集水器贴集水标签、净水器贴净化标签、能量阵列与充能器贴供电标签（据 WaterTowerWindow.cs:151-230、WaterTowerPlusConfig.cs:44-46、68、92-114）。
- 3 个过滤器槽，按槽位顺序过原版滤芯（据 WaterTowerPlusConfig.cs:116-120）。
- 取水槽加「取水」按钮：容器已拥有、箱里有水、容器有余量就搬（据 WaterTowerWindow.cs:1339-1436）。
- 夜里结算，同一条 `EndNight` 钩子：之前记台数，之后跑结算（据 HarmonyPatches.cs:73-86）。
- 机器里放了储水容器，这一台就交回原版结算，塔不接管（据 NightSettlement.cs:631、1315）。
- 塔的蓄水箱不在槽里，这一晚跳过这座塔（据 NightSettlement.cs:183-197）。

## 夜里结算的顺序

| 阶段 | 发生了什么 | 来源 |
| --- | --- | --- |
| 1. 记台数 | `EndNight` 之前把全场运行中的集水器台数拍一张快照 | 据 HarmonyPatches.cs:73-86、NightSettlement.cs:117-150 |
| 2. 补箱 | 固定塔先检查蓄水箱槽，缺箱就修 | 据 NightSettlement.cs:183-188 |
| 3. 扫描 | 刷新登记表、槽锁与塔内部件的归属 | 据 NightSettlement.cs:160-200、SlotOwnershipRepair.cs:10-170 |
| 4. 补产 | 工作区里没有容器的集水器往塔里倒一次 | 据 NightSettlement.cs:926-975 |
| 5. 过滤与净化 | 3 个槽依次过滤芯；净水器按正式版顺序净化 | 据 NightSettlement.cs:1315-1330 |
| 6. 刷新 | 状态文字、水位贴图档位、便签一起更新 | 据 NightSettlement.cs:334、TowerFixture.cs:992-1016 |

- `EndNight` 重复触发时整轮跳过，不会把同一晚算两遍（据 NightSettlement.cs:91-110）。
- 读档后会对塔内部件重跑一轮载入流程：改装、锁、损坏标记、涡轮资格标签、电流转换器状态等一共 13 项，免得固定塔里的机器丢状态（据 TowerFixture.cs:34-48）。
- 涡轮三档（基础、高级、超科技）各自接管自己的建造动作；用在塔内没有容器的机器上时，塔替它执行一次补产或净化（据 TurboPatches.cs:108-140、NightSettlement.cs:1431）。

## 塔上的说明书

塔里自带的便签写着四条用法：

1. 工作区里要正常放集水器或净水器，以及能量阵列。
2. 机器里放了储水容器，产物就留在机器里；不放，产物直接进水塔的蓄水区。
3. 过滤器槽放原版过滤物品，按槽位顺序结算。
4. 右键蓄水箱进行装备，可以快捷倒水。

（据 Localization/zh.csv 的 `item_note_description`、WaterTowerPlusConfig.cs:206）

前三条和实现一致。第 4 条是沿用的旧文案：固定塔的蓄水箱槽建好就锁上（重建之后也会补锁），箱取不出来，这一条在这座塔上实际用不到（据 WaterTowerWindow.cs:394-407、TowerTankRepair.cs:298-311）。

## 产水算法

开关与可购买水塔一致：模组设置里的 `IMBA`，默认 0，取值 0 或 1（据 ModSettings.cs:11-21、47-57）。

- `IMBA=0`（共享空气，默认）：取集水器的原版产量，再用原版 `ApplySharedAir(产量, 台数)` 折算（据 NightSettlement.cs:957-967）。台数口径是「全场运行中的集水器 + 塔内没有容器又能跑的集水器」，至少按 1 台算（据 NightSettlement.cs:520-555）。
- `IMBA=1`（线性）：跳过折算，每台按全额产（据 ModSettings.cs:47-57、NightSettlement.cs:960-967）。
- 切换只影响塔内没有容器的集水器，下一次夜间结算生效；净水器不受这个开关影响，始终用正式版新的净化顺序（据 Localization/zh.csv 的 `config_imba_tooltip`、NightSettlement.cs:960-967）。
- 台数同样在 `EndNight` 之前拍快照；开关值变了才重新数（据 NightSettlement.cs:117-150）。
- 集水器工具提示会按当前口径显示折算后的产量，共享空气时还会写出运行台数与折算比例（据 HarmonyPatches.cs:17-71）。

## 蓄水箱与自愈

固定塔比可购买的水塔多一层「弄丢了怎么办」：

- 每晚会先检查这座塔的蓄水箱槽；槽里没有 `watertower_plus_tank` 就进修复流程（据 NightSettlement.cs:183-188、TowerTankRepair.cs:10-34）。
- 修复按顺序找：塔内其他地方 → 玩家物品里的同款箱 → 存档边车 → 都找不到就新建一只空箱；新建时旧水量无法恢复（据 TowerTankRepair.cs:72-124）。
- 槽里被别的物品占着时，不移动也不销毁，只临时解锁槽位，等玩家取走后下一轮再锁（据 TowerTankRepair.cs:53-67）。
- 读档时优先按边车（`watertowerplus_save_<槽位>.json`）重建塔；水体特征单独存一份 `…features.json`，重建时一起还原（据 FixturePersistence.cs:1040、1065、TowerFeatureStore.cs:93-219）。
- 边车存在但这一场读不进来时，拒绝安装，也不会先建一座空塔再去叠（据 FixturePersistence.cs:502、TowerFixture.cs:445-480）。
- 塔内部件的归属会被定期补齐，避免蓄水箱、便签被当成无主物品（据 SlotOwnershipRepair.cs:10-170）。

## 取水与拖放

- 按钮取水：取水槽里放容器，点「取水」，从箱里往容器搬（据 WaterTowerWindow.cs:1339-1370）。
- 拖放接水：设置里打开 `FILL_FIRST` 之后，把已拥有的水瓶或水容器从世界拖到塔上，直接从箱里接水，容器留在原处、不放进塔里；窗口内的取放不受影响（据 ModSettings.cs:57、TowerDragFill.cs:9-74）。
- 关掉 `FILL_FIRST`（默认）时，拖到塔上按原版行为处理（据 Localization/zh.csv 的 `config_fill_first_tooltip`）。

## 数值一览

| 数值 | 默认 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 解锁价 | 1000 | 否 | 据 WaterTowerPlusConfig.cs:132 |
| 人脉前置 | `WATER_TRADER` | 否 | 据 WaterTowerPlusConfig.cs:134 |
| 蓄水箱容量 | 600 L（600000） | 否 | 据 WaterTowerPlusConfig.cs:34 |
| 工作区 | 16×18 | 否 | 据 WaterTowerPlusConfig.cs:44-46 |
| 塔体占格 | 6×8 | 否 | 据 WaterTowerPlusConfig.cs:36-38、WaterTowerWindow.cs:1471-1500 |
| 塔体贴图档位 | 5 | 否 | 据 WaterTowerPlusConfig.cs:176、TowerFixture.cs:1018-1037 |
| 过滤器槽 | 3 | 否 | 据 WaterTowerPlusConfig.cs:116 |
| 产水算法 | 0 共享空气 | 是，0 或 1 | 据 ModSettings.cs:11-21、47-57 |
| 拖放接水 | 关 | 是，0 或 1 | 据 ModSettings.cs:23-33、57 |
| 单轮最多机器 | 64 台 | 否 | 据 WaterTowerPlusConfig.cs:128 |
| 固定塔数量 | 1 | 否 | 据 TowerFixture.cs:417-490、440-444 |

## 常见问题

- 解锁了却看不到塔：塔只在店铺场景里显示，离店后整扇窗口会被隐藏，回店才恢复（据 TowerFixture.cs:200-320）。
- 塔不产水：先看蓄水箱在不在槽里（自愈会补，但补的是空箱）、工作区里的机器有没有电、机器里是不是放了容器（据 NightSettlement.cs:183-197、926-967）。
- 蓄水箱不见了：夜里会先找再建，找回的箱水量保留，新建的箱是空的（据 TowerTankRepair.cs:72-124）。
- 和可购买的水塔一起装：两套实现用不同的物品 ID（`watertower` 与 `watertower_plus`），各自只登记、结算自己那种塔，可以同时启用（据 WaterTowerConfig.cs:67-71、WaterTowerPlusConfig.cs:48、102）。

## 相关页面

- [水塔 Plus（WaterTowerPlus）](../mods/watertowerplus.html) —— mod 导航页，物品与版本说明从这里进。
- [水塔产水与工作区](watertower-machine.html) —— 可购买水塔的同款机制，流程与过滤器、涡轮加速器的细节在这里。
- [生产与经营](../sections/production-extensions.html) —— 本 mod 所在的分区。
