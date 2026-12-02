---
title: '手机回收与维修（收购、检测、拆解、翻新与维修资质）'
mod: CyberElectronics
---
*适用版本：深空爱回收：电子产品（CyberElectronics）v1.4.607*

手机是这套 mod 的主线：先让展示柜里的电子产品招来回收商或供货商，从旧机里挑出值得修的；再在工作台上拆壳、检测、换件、修膜，把二手甚至报废的机器修回可售状态；最后靠维修资质证书接客户送修单，按证书等级收工费。整条链路只写 mod 自己的存档键，不动原版派系声望。

为方便核对，下文 `CyberElectronics.decompiled.cs` 指主程序集 `CyberElectronics.dll` 用 ilspycmd 8.2.0 反编译出的单文件；物品定义、`FeatureRules`、内嵌数据表等仍在 `CyberElectronics.Items.dll` 的缓存里，按文件名单独标注。

## 触发条件

- 展示柜里只要有一件 `ce_electronics` 类物品、总价值大于 0，原版每日买家选择就会换成电子产品买家；没有广告牌时在「电子产品广告买家」和「电子产品回收商」之间各一半抽取（据 CyberElectronics.decompiled.cs:80526-80536、80509-80521）。
- 电子产品广告牌本身是 2×2、价值 200 的展示柜专用物品，放进展示柜后预测面板会以 75 的权重列出它带来的买家（据 CyberElectronics.decompiled.cs:80370-80430、80541-80568）。
- 电子产品回收商按 `ce_electronics` 标签收货，也收破损电子产品；首次到店时预算为 `500 + 0~99 + 天数 × 100`，之后成交按原版规则扣预算（据 CyberElectronics.decompiled.cs:21795-21835）。
- 原版拾荒客与小偷的供货对白结束后，mod 会追加电子产品：拾荒客 35%、小偷 45% 概率触发，每次 1 到 2 件；非偷来的手机价值不得超过 300，且跳过上层区专属货（据 CyberElectronics.decompiled.cs:7897-7913、28850-28898）。
- 两个分区供货商按客户池随机来访：下层翻新商、上层零件工具商；普通间隔 2 到 5 天，摆广告牌时 1 到 3 天（据 CyberElectronics.decompiled.cs:7903-7909、89220-89290）。
- 回收行情事件：上涨 +25%、下跌 -25%，权重 10、持续 2 天、冷却 5 天（据 CyberElectronics.decompiled.cs:7940-7948）。

## 收购与检测

旧手机的机况在生成时掷骰：先看 10% 报废，没报废再看 65% 二手、30% 锁定；贴膜破损默认不生成（配置项为空），电量在 10 到 100 之间，之后每天掉 5 点（据 CyberElectronics.decompiled.cs:7922-7935、61695-61728）。

报价不是只看标价，而是取三者中的最高值：物品当前价值、`50 × 数量`、以及「组件估值 − 故障扣款 − 报废扣款」。故障扣款固定为：二手 -50、锁定 -50、贴膜或屏幕破损合计 -30、报废 -100，最低仍按 50 结算（据 CyberElectronics.decompiled.cs:61542-61635；FeatureRules.cs:7-79）。

检测面板把问题拆成四项：贴膜破损、屏幕破损、手机锁定、手机报废。屏幕问题要先看屏，锁定和报废要先尝试开机；报废机开机无响应，空电的机器要先充电，锁定的机器会索要原主密码（据 CyberElectronics.decompiled.cs:49933-50020、50098-50125）。

议价时每指出一项真实问题，报价立刻下调；同一个问题不能重复砍。说错两次，商人就不再接受这部手机本次的议价；没检测过的项目也不能拿来砍价（据 CyberElectronics.decompiled.cs:49973-50010、50142-50195）。

## 拆解与维修

工作台一次只放一部手机。先用吸盘取下外壳，外壳取下后才能取内部件；电路上有污渍时用清洁刷清理，之后可用检测仪读取各部件状态（据 CyberElectronics.decompiled.cs:26536-26640）。

可拆部件共 8 类：电池、主板、充电小板、连接排线、屏幕总成、基础灰芯片、摄像头、外壳。屏幕挂在外壳下，芯片挂在主板上；整机由 6 个活动部件（电池、充电小板、排线、芯片、摄像头、外壳）加屏幕组成（据 CyberElectronics.decompiled.cs:72294-72323、72617-72630）。

拆下大多数活动部件会掉 10 点完好度，主板不扣；学习相关技能后损耗可减少，带特定附魔的部件可以免掉这次损耗（据 CyberElectronics.decompiled.cs:64189-64199、56293-56303）。

部件完好度是 0 到 100 的连续值，只有 0 才算损坏；修复套组按「缺失状态 × 部件系数」扣点。每份套组有 100 点，电池与摄像头系数 0.5、充电小板与排线 0.25、主板/屏幕/芯片/外壳 1.0。比如外壳从 0 修到 100 要 100 点，电池从 0 修到 100 只要 50 点（据 CyberElectronics.decompiled.cs:71134-71160；components.json:3-48）。

材料档次低于部件品质时，每低一档点数需求翻倍、单点修复效力减半；点数不够时只修一部分，剩下的完好度留在材料里，材料的售价按剩余点数比例折算（据 CyberElectronics.decompiled.cs:70096-70100、71160-71175）。

主板可以整机拖着维修套组修；其他散件必须和材料放在同一仓库里，拖材料到部件上使用。安装时槽位必须为空，屏幕要装进外壳、芯片要装进主板；排线装回后整机才算接通（据 CyberElectronics.decompiled.cs:27410-27470、27106-27208、72586-72630）。

学会「快速拆装」后，工作台会多出一排快捷键，可用 1 到 6 执行拆解、检测、维修、组装、收回和放置（据 CyberElectronics.decompiled.cs:64767、23858-23862）。

## 翻新与证书

「二手」不是永久标签：外壳完好度低于或等于 90 时手机才算二手，把外壳修到 90 以上，状态会自动去掉二手，报价里的 -50 也随之消失（据 CyberElectronics.decompiled.cs:25920-25937、FeatureRules.cs:81-104）。

支持工作台维修的机型共 11 款：断巷 M1、灰壳三防、折光双折叠、墨页电子纸、夜线加密、银环全息，以及苹果 16 Pro、三星 S25 Ultra、小米 15 Ultra、华为 Mate 70 Pro、红魔 10 Pro；希娅的个人手机按银环全息处理（据 CyberElectronics.decompiled.cs:72306-72340、Catalog.cs:20-28）。

维修资质是接单的门槛。卖出第一件电子产品后，电子产品协会办事员会在次日来访；交 150 信用点办入会，拿到初级维修资质证书。把证书放进展示柜，才会有客户带着故障手机上门（据 CyberElectronics.decompiled.cs:51515-51527、51690-51710、51780-51850、51502-51507）。

证书物品只有初级与高级两件，但显示名和图标会按证书档位刷新成初级、中级、高级、特级；档位不能花钱购买，要在协会晋级赛里升（据 CyberElectronics.decompiled.cs:53840-53866、52655-52665）。

维修单固定工费按交付时的证书等级：初级 50、中级 100、高级 200、特级 400，再另加「整机增值的 20%」；整机增值就是交付价值减去送修时价值（据 CyberElectronics.decompiled.cs:55681-55705、52360-52366）。

普通维修单带 1 到 3 个故障，可能是电池、充电小板、排线、屏幕、芯片、摄像头，也可能追加异响或藏冰等特殊故障；性能委托没有故障，只要求把整机性能推到目标值。高级资质后还会出现属性验收单，要求性能、像素、容量、续航或外观达到指定值（据 CyberElectronics.decompiled.cs:52392-52413、55263-55266、53933-53960）。

完成 10 单并持有高级资质证书后，才进入高级维修档（性能证书达到 3 档也会直接开放）；高级资质同样来自协会晋级赛，不能直接购买（据 CyberElectronics.decompiled.cs:52707-52730、52655-52665）。性能委托的目标区间随证书档位放开：初级 75 到 225，中级到 330，高级到 450，特级到 600（据 CyberElectronics.decompiled.cs:53872-53905）。

## 数值一览

| 项目 | 默认值或公式 | 说明 | 来源 |
| --- | --- | --- | --- |
| 回收商预算 | 500 + 0~99 + 天数 × 100 | 展示电子产品招来的买家 | 据 CyberElectronics.decompiled.cs:21826-21828 |
| 广告牌 | 2×2，价值 200 | 放进展示柜才生效，预测权重 75 | 据 CyberElectronics.decompiled.cs:80370-80430、80568 |
| 拾荒客追加概率 | 35% | 每次 1 到 2 件 | 据 CyberElectronics.decompiled.cs:7899、7911-7913 |
| 小偷追加概率 | 45% | 同上，且可带赃物标记 | 据 CyberElectronics.decompiled.cs:7901 |
| 拾荒手机价值上限 | 300 | 上层区专属货不出现 | 据 CyberElectronics.decompiled.cs:28762、28850-28857 |
| 普通供货间隔 | 2 到 5 天 | 下层翻新商、上层零件商 | 据 CyberElectronics.decompiled.cs:7903-7905 |
| 广告供货间隔 | 1 到 3 天 | 必须短于普通间隔 | 据 CyberElectronics.decompiled.cs:7907-7909、8055 |
| 二手 / 锁定 / 报废 | 65% / 30% / 10% | 先判报废，再判二手与锁定 | 据 CyberElectronics.decompiled.cs:7924-7932 |
| 电量 | 10 到 100，日耗 5 | 空电要先充电才能开机检测 | 据 CyberElectronics.decompiled.cs:7930-7934 |
| 行情事件 | +25% / -25% | 持续 2 天，冷却 5 天，权重 10 | 据 CyberElectronics.decompiled.cs:7940-7948 |
| 二手扣款 | -50 | 外壳修到 90 以上后消失 | FeatureRules.cs:7-15、59-79 |
| 锁定扣款 | -50 | 解锁后消失 | FeatureRules.cs:13、36-43 |
| 贴膜 / 屏幕扣款 | 合计 -30 | 两种破损只扣一次 | FeatureRules.cs:11、27-34、70-73 |
| 报废扣款 | -100 | 修复报废状态后消失 | FeatureRules.cs:15、45-52 |
| 报价下限 | 50 | 再差也按 50 收 | FeatureRules.cs:78 |
| 议价容错 | 2 次 | 错两次后本次不再议价 | 据 CyberElectronics.decompiled.cs:49973-50010 |
| 拆件损耗 | 10 点 | 技能与附魔可减免 | 据 CyberElectronics.decompiled.cs:64189-64199 |
| 套组容量 | 100 点 / 份 | 余量保留并按比例计价 | components.json:3-48；据 CyberElectronics.decompiled.cs:70013 |
| 部件系数 | 电池、摄像头 0.5；充电、排线 0.25；其余 1.0 | 点数 = 缺失值 × 系数 × 跨档倍数 | 据 CyberElectronics.decompiled.cs:71134-71160 |
| 协会入会费 | 150 信用点 | 首笔电子产品成交后次日来访 | 据 CyberElectronics.decompiled.cs:51414、51780-51850 |
| 固定工费 | 50 / 100 / 200 / 400 | 按交付时证书档位 | 据 CyberElectronics.decompiled.cs:55681-55691 |
| 整机增值分成 | 20% | 另加在固定工费上 | 据 CyberElectronics.decompiled.cs:55693-55705 |
| 性能委托上限 | 225 / 330 / 450 / 600 | 对应初级到特级 | 据 CyberElectronics.decompiled.cs:53872-53905 |

## 相关物品

- [[ce_phone_repair_certificate]] —— 初级维修资质证书，入会后放进展示柜才开始接维修单。
- [[ce_phone_repair_advanced_certificate]] —— 高级维修资质证书，十单之后晋级用。
- [[ce_repair_kit_t1]]、[[ce_repair_kit_t2]]、[[ce_repair_kit_t3]]、[[ce_repair_kit_t4]] —— 四档维修套组，每份 100 点。
- [[ce_multimeter]] —— 检测仪，读取部件完好度。
- [[ce_suction_cup]] —— 吸盘，取外壳用。
- [[ce_phone_mainboard]]、[[ce_phone_mainboard_brand]] —— 通用与品牌主板，可整机拖材料维修。

## 相关页面

- [电子产品线](CyberElectronics-electronics-line.html) —— 3D 打印、维修套组与芯片、外设、希娅服装。
- [深空爱回收：电子产品](../mods/CyberElectronics.html) —— mod 导航页与物品总览。
- [生产与经营](../sections/production-extensions.html) —— 店铺经营类 mod 所在的分区。
- [物品检索器](../search.html) —— 按名称或 ID 查这个 mod 的 46 件物品。
