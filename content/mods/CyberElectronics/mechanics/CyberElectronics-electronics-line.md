---
title: '电子产品线（3D 打印、维修套组与芯片、配件、希娅服装）'
mod: CyberElectronics
---
*适用版本：深空爱回收：电子产品（CyberElectronics）v1.4.607*

手机维修之外，这套 mod 还有一条完整的电子产品线：组件打印机把废料打成瓶装水与维修套组，组件强化台把套组芯片或手机部件强化升档，外设与音箱显示器则靠展示柜吸引买家。希娅线把旧手机、维修资质考核和两套服装串在一起。下文 `CyberElectronics.decompiled.cs` 指主程序集 `CyberElectronics.dll` 的单文件反编译结果，`CyberElectronics.Npcs.decompiled.cs` 指 NPC 程序集；物品与内嵌数据表按各自的文件名标注。

## 触发条件

- 组件打印机价值 500、占 4×4，机器自带电池槽、材料表与输出格；打印一次基础耗电 4 点，必须装电池（据 catalog.json:286-296；CyberElectronics.decompiled.cs:50545-50620、50990-50994、51160-51208）。
- 打印机内部有 6×4 输出格和 1×1 的芯片插槽；不装芯片只能打瓶装水，装入维修套组打印芯片后才打印对应档位的套组（据 CyberElectronics.decompiled.cs:51160-51208、51030-51060）。
- 组件强化台价值 650、占 4×3，两个药剂槽分别放强化剂与保险剂，可放组件或打印芯片；强化剂提高成功率，保险剂保住失败时不掉级（据 catalog.json:395-398；CyberElectronics.decompiled.cs:37008-37060、37940-37990）。
- 展示柜里放外设、显示器或音箱会增加店铺吸引力；放电子产品广告牌会改写每日买家（据 CyberElectronics.decompiled.cs:31981-32010、80526-80568）。
- 希娅首次到访会留下旧手机与《电子产品回收手册》；之后她按主线进度收购电子产品、委托修机、送服装（据 CyberElectronics.Npcs.decompiled.cs:16655、16830-16850）。

## 3D 打印

打印材料分塑料与金属两种，机器右侧的 Material 表以 1000 点为满、每 250 点一档显示（据 CyberElectronics.decompiled.cs:51211-51235）。

打印分四步：把机器摆进工作间并装上电池，向材料表投入可回收物，把芯片插进 1×1 芯片槽，最后在面板里选择产物与数量。成品从 6×4 输出格取出；机器窗口固定，不能像普通容器那样改大小（据 CyberElectronics.decompiled.cs:50988-51060、51160-51208）。

可回收的原料与产出：

| 原料 | 塑料 | 金属 | 来源 |
| --- | --- | --- | --- |
| 电线 `wire` | 25 | 0 | 每件 |
| 盒钉 `box_nail` | 0 | 25 | 每件 |
| 废金属 `scrap_metal` | 0 | 15 | 每件 |
| 金属锭 `metal_ingot` | 0 | 品质 × 20 | 品质大于 0 时按品质算 |
| 打印塑料 `printer_plastic` | 50 | 0 | 每件 |

（据 CyberElectronics.decompiled.cs:51065-51101）

打印配方：

| 产物 | 塑料 | 金属 | 耗电 | 备注 |
| --- | --- | --- | --- | --- |
| 小瓶水 | 10 | 0 | 4 | 一次选三种水瓶 |
| 瓶装水 | 20 | 0 | 4 | 同上 |
| 大瓶水 | 40 | 0 | 4 | 同上 |
| 稀有维修套组 | 10 | 10 | 4 | 需 T1 芯片 |
| 精良维修套组 | 20 | 20 | 4 | 需 T2 芯片 |
| 尖端维修套组 | 30 | 30 | 4 | 需 T3 芯片 |
| 绝密维修套组 | 40 | 40 | 4 | 需 T4 芯片 |

（据 CyberElectronics.decompiled.cs:50988-50994、51106-51120）

技能会把配方变便宜：材料节约最高 95%（每种材料至少保留 1 点）、回收增益最高 +100%、耗电最多降到 1 点；学会「双倍打印」后每份耗材产出 2 份套组，芯片本身不消耗（据 CyberElectronics.decompiled.cs:84438-84500、50764-50795）。

打印成品会继承机器面板上的品质加成：出件时把 `TOTAL_PERCENTAGE_QUALITY_BONUS_INT` 与随机种子写进材料，所以同一张芯片在不同机器上打出的套组成色可能不同；芯片只决定档位，不决定品质（据 CyberElectronics.decompiled.cs:50795-50805）。

## 维修套组与芯片

四档套组都是 100 点维修容量，价值分别为 24、44、64、84；使用时按缺失完好度与部件系数扣点，余量留在同一件材料里，售价按剩余点数折算（据 components.json:3-48；CyberElectronics.decompiled.cs:70013、71134-71175）。

套组本身既可以从分区供货商买到，也可以自己打印；24 到 84 只是满点时的基础价，用掉一部分后按剩余点数折价，所以半份套组的卖价也会跟着降（据 CyberElectronics.decompiled.cs:70013、71168-71175）。

打印芯片是套组的蓝图：芯片价值 120、240、480、960，装入打印机后每次打印消耗 1 个打印耗材，芯片可反复取回。T1 芯片可以直接购买，T2 到 T4 只能靠强化台把低档芯片升上去（据 printer-modules.json:3-45；CyberElectronics.decompiled.cs:50764-50795、39022-39045）。

芯片强化规则：

| 档位 | 等级上限 | 成功 | 大成功 | 失败 | 说明 |
| --- | --- | --- | --- | --- | --- |
| T1 | 10 | +1 级 | +2 级 | -1 级 | 到上限后升 T2 |
| T2 | 20 | +1 级 | +2 级 | -1 级 | 到上限后升 T3 |
| T3 | 30 | +1 级 | +2 级 | -1 级 | 到上限后升 T4 |
| T4 | 40 | +1 级 | +2 级 | -1 级 | 满级封顶 |

（据 CyberElectronics.decompiled.cs:38870-38960）

成功率从 1 级的 100% 起，每 9 级减半，再乘品质系数与强化剂加成（强化剂 ×1.25）；大成功占成功率的 1/7。失败会掉 1 级，放保险剂则改为维持原级；每次尝试消耗 1 份对应药剂，并扣基础 4 点电（随机器效率与性能降低，最少 1 点）（据 CyberElectronics.decompiled.cs:37020-37060、37940-38200）。

组件与芯片共用同一台强化台。手机部件必须先修好并拆出，损坏的部件不能强化；部件满级且品质未到顶时会升品质，品质与等级一起决定整机性能（据 CyberElectronics.decompiled.cs:37020-37060、63700-63780）。

## 配件与展示柜

外设共 10 件，分电脑与视听两组；价值超过 300 的 5 件只在上层区出现（据 catalog.json:146-284；Catalog.cs:142-145）。

| 物品 | 价值 | 展示加成 | 备注 |
| --- | --- | --- | --- |
| 灰壳光电鼠标 | 120 | 无 | 下层区常见 |
| 厚膜旧键盘 | 160 | 无 | 下层区常见 |
| 翻修液晶显示器 | 280 | 吸引力 +10 | 显示器组 |
| 旧音箱 | 150 | 吸引力 +5 | 音箱组 |
| 补缝头戴耳机 | 190 | 无 | 下层区常见 |
| 游隼低延迟无线鼠标 | 380 | 无 | 上层区专属 |
| 回声低轴无线键盘 | 520 | 无 | 上层区专属 |
| 光幕高刷显示器 | 580 | 吸引力 +20 | 上层区专属，显示器组 |
| 相位共振音箱 | 340 | 吸引力 +10 | 上层区专属，音箱组 |
| 静场降噪耳机 | 480 | 无 | 上层区专属 |

（据 catalog.json:146-284；CyberElectronics.decompiled.cs:31981-32010）

吸引力只在同类里取最高：音箱与显示器各取一件，两组可以叠加，所以「光幕显示器 + 相位音箱」＝ +30，而不是把四件都加一遍。取出或卖掉后加成立刻撤销（据 CyberElectronics.decompiled.cs:31981-32010、32024-32040）。

广告牌价值 200、占 2×2，预测面板里以 75 的权重出现；电子产品回收商的基础预算为 `500 + 0~99 + 天数 × 100`，广告买家与回收商各占一半（据 CyberElectronics.decompiled.cs:80370-80430、80541-80568、21826-21828）。

供货商也会卖外设与工具：下层翻新商给的手机九成是二手、三成是报废、性能取两次 35 到 85 中较低的一次；上层零件工具商只有一成二手、性能取较高的一次，并卖上层区专属的外设与工具（据 CyberElectronics.decompiled.cs:89220-89265）。

## 服装与希娅

两套希娅服装都是 1000 价值、4×4：斗争血脉/III 与缠梦古堡。希娅到店、好感大于 50、且首访已完成时，把服装送给她就会永久解锁换装；解锁后可以在电话里叫她来换，或直接赠送另一套（据 sia-outfits.json:1-28；CyberElectronics.Npcs.decompiled.cs:9332-9344、9519-9530）。

希娅首访会留下 1 台断巷 M1 二手机与《电子产品回收手册》，并开放后续收购。首访机是基础灰组件、各活动部件完好度 21 的低价旧机，屏幕本身完好，适合当作第一次拆装修的练习对象（据 CyberElectronics.Npcs.decompiled.cs:16655、16840-16850；CyberElectronics.decompiled.cs:73837-73870）。

她的收购预算为 `400 + 0~49 + 天数 × 4`，再乘主线倍率（资格公布与报价就绪各 +50%），最后加上仓库与容器里最贵两部可售手机价值的 80%，再固定加 100（据 CyberElectronics.decompiled.cs:32250-32296）。

她的收购偏好与普通回收商不同：不收破损电子产品，但收拆下来的手机部件；到访由主线与好感推进，首访、换装、委托都写在同一份存档里（据 CyberElectronics.decompiled.cs:32088-32094）。

换装有两条入口：到店对话里选「给你换一套衣服」，或在电话里叫她换；两套服装分别解锁，换回原装只改当前外观，不会清掉已解锁记录（据 CyberElectronics.Npcs.decompiled.cs:9553-9600、9714-9770）。

希娅的个人手机与资质考核手机都走工作台：

| 项目 | 要求 | 来源 |
| --- | --- | --- |
| 希娅的个人手机 | 整机装齐、已合壳、保护膜修好、整机状态 > 80、性能 ≥ 108.9 | 据 CyberElectronics.decompiled.cs:73829-73925 |
| 资质考核手机 | 同样要装齐并修好；性能 ≥ 99，考核机品质固定为 1 档 | 据 CyberElectronics.decompiled.cs:73860-73925 |
| 考核期限 | 领到考核机后 7 天到期 | 据 CyberElectronics.Npcs.decompiled.cs:19342 |
| 卖掉考核机 | 希娅拉黑并中止回收合作 | 据 CyberElectronics.Npcs.decompiled.cs:19361-19390 |

（性能口径是 `60 × 整机性能`，状态口径是 `RepairAttributes.Weighted` 的加权完好度，两者都按整机算，不要求原装件。）

## 数值一览

| 项目 | 默认值 | 说明 | 来源 |
| --- | --- | --- | --- |
| 组件打印机 | 500 信用点，4×4 | 电池供电，输出 6×4 | catalog.json:286-296；据 CyberElectronics.decompiled.cs:51160-51208 |
| 单次打印耗电 | 4 | 技能可降到 1 | 据 CyberElectronics.decompiled.cs:50992、84495-84500 |
| 材料表容量 | 1000 点 | 每 250 点一档，共 5 档 | 据 CyberElectronics.decompiled.cs:51211-51235 |
| 套组容量 | 100 点 / 份 | 余量保留并折价 | components.json:3-48；据 CyberElectronics.decompiled.cs:70013 |
| 套组售价 | 24 / 44 / 64 / 84 | T1 到 T4 | components.json:7、19、31、43 |
| 芯片售价 | 120 / 240 / 480 / 960 | T1 到 T4 | printer-modules.json:6、17、28、39 |
| 芯片等级上限 | 10 / 20 / 30 / 40 | 到顶后升档 | 据 CyberElectronics.decompiled.cs:38874-38882 |
| 强化成功率 | 每 9 级减半 | 强化剂 ×1.25，大成功占 1/7 | 据 CyberElectronics.decompiled.cs:37020-37045 |
| 强化耗电 | 基础 4，最少 1 | 随机器效率与性能降低 | 据 CyberElectronics.decompiled.cs:37029-37032 |
| 组件强化台 | 650 信用点，4×3 | 强化剂 / 保险剂各 10 | catalog.json:395-406 |
| 展示加成 | 音箱 +5 / +10，显示器 +10 / +20 | 同类取最高，两组可叠加 | 据 CyberElectronics.decompiled.cs:31989-32006 |
| 广告牌 | 价值 200，2×2 | 预测权重 75 | 据 CyberElectronics.decompiled.cs:80370-80430、80568 |
| 希娅服装 | 1000 / 套 | 好感 > 50 且首访完成后赠送 | sia-outfits.json:1-28 |

## 相关物品

- [[ce_3d_printer]] —— 组件打印机，打印瓶装水与维修套组。
- [[ce_printer_module_t1]]、[[ce_printer_module_t2]]、[[ce_printer_module_t3]]、[[ce_printer_module_t4]] —— 四档打印芯片，T2 起只能强化升档。
- [[ce_component_upgrade_station]] —— 组件强化台，强化芯片与手机部件。
- [[ce_enhancement_reagent]]、[[ce_insurance_reagent]] —— 强化剂与保险剂。
- [[ce_repair_kit_t1]]、[[ce_repair_kit_t4]] —— 低档与顶档维修套组。
- [[ce_spectral_display]]、[[ce_phase_speaker]] —— 展示柜加成的两件代表。
- [[ce_outfit_sia_struggle_iii]]、[[ce_outfit_sia_dream_castle]] —— 希娅的两套服装。

## 相关页面

- [手机回收与维修](CyberElectronics-phone-recycling-repair.html) —— 收购、检测、拆解、维修与维修资质。
- [深空爱回收：电子产品](../mods/CyberElectronics.html) —— mod 导航页与物品总览。
- [生产与经营](../sections/production-extensions.html) —— 店铺经营类 mod 所在的分区。
- [物品检索器](../search.html) —— 按名称或 ID 查这个 mod 的 46 件物品。
