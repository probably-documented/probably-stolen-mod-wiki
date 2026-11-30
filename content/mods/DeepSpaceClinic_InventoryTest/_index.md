---
title: 深空诊所2077
---
*适用版本：深空诊所2077（DeepSpaceClinic_InventoryTest）v0.1.0-ui.227*

在当铺里腾出一角开诊所：挂上执业医师资格证，把检测仪装进墙上的槽位，给下层区的伤者清创缝合，再一步步做到九种义体植入、脑机芯片和义体加工。版本号以 `ui.` 递增，当前是 UI 测试版。

## 简介

这个 mod 把「医疗业务」做成一整条店铺经营线：先通过网络升级付费请维克托引荐，或者直接用新职业「见习医师」开局，之后每两天会有额外的伤者上门。检测、接诊、备料、消毒、铺巾、手术、结算都在店内完成，报酬和医疗声望单独记账，不动原版派系声望。

义体线覆盖皮下护甲、义眼、弹道协处理器、强化肌腱、大猩猩手臂、螳螂刀、突触加速器、克伦齐科夫与斯安威斯坦，另有四级脑机芯片和一套义体金刚。原胚在维克托的夜间诊所购买，材料与助焊剂决定成品成色，成色再决定手术难度、费用和术后风险。

这是 UI 测试版：作者在工坊页按 `ui.NNN` 逐轮记录改动，很多条目仍写着「游戏内验收待完成」。页面里的数值以反编译源码为准，与 README 冲突时按源码口径。

## 收录内容

| 分类 | 内容 | 入口 |
| --- | --- | --- |
| 机制 | 诊所经营：开店、资质、检测仪、接诊备料、手术阶段与结算 | [诊所经营](../mechanics/DeepSpaceClinic_InventoryTest-operations.html) |
| 机制 | 义体与药品：九种义体、脊柱接线、义眼校准、抑制剂、加工炉与芯片 | [义体与药品](../mechanics/DeepSpaceClinic_InventoryTest-implants.html) |
| 物品 | 设施与经营：资格证、扫描仪安装槽、测试台、备料状态 | [[dsc_clinic_physician_license]]、[[dsc_clinic_scanner_station]]、[[dsc_test_bench_v1]] |
| 物品 | 检测与手术器械、耗材：检测仪、电锯、柳叶刀、消毒盒、洞巾、碘伏、灭菌芯等 21 件 | [[dsc_test_supply_scan]]、[[dsc_test_supply_sterile]]、[[dsc_test_supply_universal]] |
| 物品 | 手册与配方册：清创、胸腹、九种义体、脑机、义体金刚与锻造共 15 本 | [[dsc_clinic_manual_wound]]、[[dsc_clinic_manual_practice]]、[[dsc_clinic_forge_book]] |
| 物品 | 义体原胚与成品：9 种原胚对应 9 种成品 | [[dsc_clinic_mold_skin]]、[[dsc_clinic_mold_eyes]]、[[dsc_clinic_mold_neural]] |
| 物品 | 脑机芯片：基础连接、神经协处理、军用脑机、Relic 原型与破解器 | [[dsc_test_implant_brain]]、[[dsc_clinic_chip_decoder]]、[[dsc_clinic_chip_relic]] |
| 物品 | 加工与材料：加工炉、助焊剂、材料盲盒、暗柜 | [[dsc_clinic_implant_forge_v2]]、[[dsc_clinic_flux_military]]、[[dsc_clinic_flux_alien]] |
| 物品 | 义体金刚：总成、机械臂、机械腿、脊髓核心与专用手册 | [[dsc_clinic_titan_full]]、[[dsc_clinic_titan_arms]]、[[dsc_clinic_manual_titan]] |
| 物品 | 药品：免疫抑制剂与非诊所患者的边界 | [[dsc_clinic_immunosuppressant]] |

## 快速入口

- 新手上路：在网络升级里购买「开展医疗业务」，次日维克托上门送资格证、医疗箱和清创手册；把资格证挂进店内展示窗，点击右墙的绿手套开始接诊。
- 核心机制：先用检测仪扫描，再决定接诊；备料区左边放用品、右边放手册，术后按伤口或成色结算。
- 常见问题：没有资格证就进不了诊所；精神承受余量为 0 的患者不能正常接诊，只能走脑机流程；检测仪可以无限次使用，其他器械每次手术扣 1 点耐久。

## 版本说明

- 当前收录版本：0.1.0-ui.227（以 `manifest.xml` 的 ModVersion 为准）
- 本版要点：脊柱接线支持提前三格输入，碰撞后保留已完成的电路板；义眼校准从首次发射开始计时，时限 90 秒；检测仪槽位可以退回误放的物品；停用 mod 时清理诊所快捷拨号；读档恢复手册双击。
- 更早版本：作者在工坊页按 `ui.NNN` 逐条记录，本站只收录当前版本的行为。

## 相关页面

- [生产与经营](../sections/production-extensions.html) —— 店铺经营类 mod 所在的分区。
- [安装攻略](../site/install-guide.html) —— 把 mod 放进 `Mods` 目录并在模组菜单里启用。
- [物品检索器](../search.html) —— 按名称或 ID 查这个 mod 的 78 件物品。
