---
title: 化学成型机
mod: red_light_district
---
*适用版本：红灯区（red_light_district）v1.0.0（据 manifest.xml 的 `<ModVersion>`；安装目录名为 RedLightDistrict_v1.1.0）*

化学制剂成型机（机器 id 为 `redlight_chem_finisher`）是红灯区里唯一把精液加工成成品的设备：把装有精液的液体容器放进液体槽，点「配置」选一条配方，再点「产出」，就能得到五种注射器或一小瓶“精液”。它不参与夜间结算，也没有冷却，做多少只看原料够不够。原料从哪里来、成品怎么用，分别见[人才系统](rld-talent.html)与各物品页。

## 触发条件

- 触发时机：纯手动。放入容器、点「配置」、点「产出」三步都由玩家当场完成，机器自身没有计时器，也没有每日次数上限（据 RedLightChemFinisher.cs:198-208、467-493）。
- 获取方式：人才贩子每天上架，基础售价 100；场上或仓库里已经有一台就不再上架（据 TalentTrafficker.cs:898-906、RedLightChemFinisher.cs:345-385）。柜台还会给商品挂一条供应商加价条目，实际付款会略高于基础价（据 TalentTrafficker.cs:1174-1196、1247）。
- 前置条件：
  - 机器必须是买下的。贩子柜台上还没售出的那台，既打不开配方界面，也点不动产出（据 RldChemRecipeUI.cs:24-46、RedLightChemFinisher.cs:469-472）。
  - 液体槽只接受玩家拥有的、带 `LIQUID_CONTAINER_TAG` 的液体容器（据 RedLightChemFinisher.cs:140）。
  - 容器里必须有足够的 `redlight_semen`，且不能带水（据 RedLightChemFinisher.cs:428-464）。
- 概率与判定：制作本身不掷骰，六条配方都只是「精液体积够 + 容器干燥」的硬判定（据 RedLightChemFinisher.cs:440-463）。掷骰发生在成品被使用的时候，见「配方与纯度」。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 购入 | 人才贩子把化学成型机摆上柜台，基础价 100 | 已拥有一台就不再上架（据 TalentTrafficker.cs:898-906） |
| 2. 安置 | 当作 3×3 家具摆进店里或囚室 | 没有位置判定，操作全在机器窗口里完成（据 RedLightChemFinisher.cs:132、180-208） |
| 3. 装料 | 把装有精液的液体容器拖进液体槽 | 装上后机器图标换成「已装料」的那张，取走再换回（据 RedLightChemFinisher.cs:143-164） |
| 4. 选配方 | 点「配置」，在弹出的列表里选一条 | 新机器默认就是「一小瓶“精液”」（据 RedLightChemFinisher.cs:270-273、RldChemRecipeUI.cs:62-86） |
| 5. 产出 | 点「产出」，按配方量把精液转进新物品 | 条件不满足时直接返回，不弹提示（据 RedLightChemFinisher.cs:467-493） |
| 6. 评级 | 成品交给游戏的化学品评级 | 评级规则在游戏本体，待补充（据 RedLightChemFinisher.cs:488） |

规则要点：

- 内部体积单位是千分之一毫升：配方里的 2000 就是 2 ml，界面显示时除以 1000（据 RedLightChemFinisher.cs:60、489；RldChemInjectors.cs:323）。
- 机器窗口分容器、产出、控制三栏；液体槽只有 1 格，产出栏是 6×4（据 RedLightChemFinisher.cs:302-303、316-321）。
- 产物只尝试放进产出栏，代码没有检查放入是否成功（据 RedLightChemFinisher.cs:487）；产出栏放满时先清空，否则这一份成品可能拿不到手。
- 配方界面是接管游戏原版化学机的界面，再填入这六条配方（据 RldChemRecipeUI.cs:14-93）；原版界面不可用时退到自建的列表窗口，再不行就按顺序循环切换配方（据 RldChemRecipeUI.cs:95-118、120-168、197-229）。
- 控制栏的状态文字每秒刷新一次，会显示未选配方、可以产出、原料带水、原料不足四种状态（据 RedLightChemFinisher.cs:216-225、495-521）。
- 机器的悬浮提示会写出当前配方、所需体积与「不能带水」提醒（据 RedLightChemFinisher.cs:695-705）。
- 精液来源：客人夜里留在人才体内，单人上限 20 ml；用空的或只装精液的液体容器拖到人才身上即可采集，采集量取两端容量的较小值（据 PatronSystem.cs:2769、TalentData.cs:235-237、TalentTarget.cs:124-213、1727-1734）。做一瓶要 50 ml 的永恒焕活剂，得从多名人才身上攒。
- 常量里还写了一个「最多拥有 6 台」（据 RedLightChemFinisher.cs:21），但当前源码没有任何地方读取它；通过人才贩子只能买到一台（据 TalentTrafficker.cs:898-906）。

## 配方与纯度

六条配方在界面里按固定顺序排列：一小瓶“精液”、空孕催乳剂、精神恢复剂、必孕排卵剂、处女膜修复剂、永恒焕活剂（据 RldChemInjectors.cs:341-350）。它们全部要求容器干燥、全部只把精液当作活性成分（据 RedLightChemFinisher.cs:56-63、RldChemInjectors.cs:319-326）。

- 消耗量见「数值一览」。产出时把配方量的精液从容器转移到新物品里（据 RedLightChemFinisher.cs:485-487），日志按「消耗 X ml 精液」记录（据 RedLightChemFinisher.cs:489）。
- 产物纯度：产出后统一交给 `ChemicalProductHelper.GradeProduct` 评级（据 RedLightChemFinisher.cs:488）。精液小瓶在创建时会先写一份 2000、纯度 60–80 的成分（据 SemenVial.cs:27-31、136）；最终纯度如何计算，待补充。
- 纯度决定注射器能不能生效：拖动使用时掷 0–100，小于纯度才成功，失败也会消耗物品（据 RldChemInjectors.cs:490-530）。也就是说，同样一条配方做出的注射器，差别在纯度。
- 精液小瓶则是给好感不低于 90 的人才喝；喝下时按纯度概率随机提升颜值、身材或气质 1 点，好感不够会被拒绝且不消耗（据 TalentTarget.cs:2385-2445）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 机器售价（基础价） | 100 | 否 | 据 RedLightChemFinisher.cs:15、TalentTrafficker.cs:904 |
| 供应商加价 | 柜台另挂 premiumBuy15 条目，倍率待补充 | 否 | 据 TalentTrafficker.cs:1174-1196、1247 |
| 机器外形 | 3×3 | 否 | 据 RedLightChemFinisher.cs:17-19、132 |
| 液体槽 | 1 格 | 否 | 据 RedLightChemFinisher.cs:302、140 |
| 产出栏 | 6×4 | 否 | 据 RedLightChemFinisher.cs:303 |
| 配方数量 | 6 条 | 否 | 据 RldChemInjectors.cs:43-50、341-350 |
| 一小瓶“精液”消耗 | 2 ml（2000） | 否 | 据 RedLightChemFinisher.cs:60 |
| 空孕催乳剂消耗 | 5 ml（5000） | 否 | 据 RldChemInjectors.cs:45、319-326 |
| 精神恢复剂消耗 | 6 ml（6000） | 否 | 据 RldChemInjectors.cs:46、319-326 |
| 必孕排卵剂消耗 | 20 ml（20000） | 否 | 据 RldChemInjectors.cs:47、319-326 |
| 处女膜修复剂消耗 | 30 ml（30000） | 否 | 据 RldChemInjectors.cs:48、319-326 |
| 永恒焕活剂消耗 | 50 ml（50000） | 否 | 据 RldChemInjectors.cs:49、319-326 |
| 体积换算 | 1000 = 1 ml | 否 | 据 RedLightChemFinisher.cs:489、RldChemInjectors.cs:323 |
| 原料要求 | 精液足量、容器干燥不带水 | 否 | 据 RedLightChemFinisher.cs:440-463 |
| 默认配方 | 一小瓶“精液” | 是，点「配置」可换 | 据 RedLightChemFinisher.cs:270-273 |
| 产物纯度 | 由 GradeProduct 评级，规则待补充 | 否 | 据 RedLightChemFinisher.cs:488 |
| 精液小瓶初始成分 | 2000、纯度 60–80 | 待补充 | 据 SemenVial.cs:27-31、136 |
| 注射器生效概率 | 等于纯度百分比 | 否 | 据 RldChemInjectors.cs:490-530 |
| 单名人才体内精液上限 | 20 ml | 否 | 据 TalentData.cs:235-237 |
| 精液小瓶价值 | 10 | 否 | 据 SemenVial.cs:13 |
| 拥有上限常量 | 6 台（未被任何代码读取） | 否 | 据 RedLightChemFinisher.cs:21 |

## 相关物品

- [[redlight_chem_finisher]] —— 本篇主角，把精液加工成五种注射器与精液小瓶。
- [[redlight_semen_vial]] —— 2 ml 精液做成的成品，价值 10；给好感不低于 90 的人才喝，按纯度概率提升一项外观（据 SemenVial.cs:13、TalentTarget.cs:2385-2445）。
- [[redlight_injector_lactation]] —— 空孕催乳剂，给「已催乳」，当天就能拖进榨乳室；已催乳时再用会被拒绝且不消耗（据 RldChemInjectors.cs:443-457、539-541）。
- [[redlight_injector_mental]] —— 精神恢复剂，精神 +30，上限 100（据 RldChemInjectors.cs:543-546）。
- [[redlight_injector_ovulation]] —— 必孕排卵剂，下次怀孕判定必中；已处于排卵中时再用会被拒绝（据 RldChemInjectors.cs:458-472、547-550）。
- [[redlight_injector_hymen]] —— 处女膜修复剂，恢复处女状态（据 RldChemInjectors.cs:551-554）。
- [[redlight_injector_rejuvenation]] —— 永恒焕活剂，年龄回溯 10 天；目标是最小年龄段或已毕业时拒绝且不消耗（据 RldChemInjectors.cs:473-488、555-566）。

## 相关页面

- [五个地点房间](rld-rooms.html) —— 榨乳室与「已催乳」状态的配合，以及机器的摆放位置。
- [人才系统](rld-talent.html) —— 体内精液的来源、好感与各项属性。
- [红灯区](../mods/red_light_district.html) —— 本 mod 的导航页与全部物品入口。
- [物品检索器](../search.html) —— 查五种注射器、精液小瓶与其他物品。
