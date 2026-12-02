---
title: 五个地点房间
mod: red_light_district
---
*适用版本：红灯区（red_light_district）v1.0.0（据 manifest.xml 的 `<ModVersion>`；安装目录名为 RedLightDistrict_v1.1.0）*

红灯区的经营内容都发生在五个地点房间里：囚室负责关押与藏人，淋浴间恢复清洁，榨乳室把催乳后的人才变成好运乳汁，缝纫机每晚缝出服装与配件，灯牌则是开启接客与招募的门面。四个可购买的房间各 100 元，灯牌由人才贩子首次到访时赠送；买下后都作为家具摆进店里使用。本篇讲它们的获取、摆放、投入与夜间结算；人才的属性与成长见[人才系统](rld-talent.html)，接客流程见[客人系统](rld-patron.html)。

## 触发条件

- 获取方式：囚室、淋浴间、榨乳室、缝纫机四个房间由人才贩子的柜台上架，单价均为 100（据 TalentTrafficker.cs:865-975）；已经拥有（或场上已有）的房间不会重复上架（据 TalentTrafficker.cs:865-975）。灯牌例外，它由人才贩子第一次到场时直接塞进背包，不需要购买（据 TalentTrafficker.cs:542-554、776-784）。
- 摆放位置：囚室、淋浴间、榨乳室、缝纫机都带囚室家具标签，囚室内层只接受人才与囚室家具（据 TalentPrison.cs:3313-3318、MilkingRoom.cs:730、SewingMachine.cs:290、ShowerRoom.cs:193-201）。房间摆在囚室之外也能被机器自身的扫描找到（据 MilkingRoom.cs:842-957、SewingMachine.cs:1236-1241），但只有囚室容器树里的人才才会被夜间喂食、自动清洁等结算认领（据 TalentPrison.cs:3485-3630）。
- 使用前提：淋浴间要先有清洁值，榨乳室要人才处于「已催乳」或泌乳期，缝纫机要一名未被指名的活人才，囚室升级要金属锭，灯牌要挂进展示柜。各自的判定见下文。
- 概率与判定：房间本身不掷骰；只有囚室外的逃跑判定、缝纫机产物抽取和乳汁档位涉及随机或查表。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 购入 | 人才贩子把尚未拥有的房间摆上柜台，四个房间各 100 元 | 灯牌不卖，首次见面直接赠送（据 TalentTrafficker.cs:776-784） |
| 2. 安置 | 把房间当作家具摆好，需要时放进囚室内层 | 囚室内层白名单只收人才和囚室家具（据 TalentPrison.cs:3313-3318） |
| 3. 投入 | 淋浴间投水或清洁日用品，榨乳室/缝纫机投入人才，囚室投入人才或金属锭 | 各房间只接受自己的那一类物品 |
| 4. 运作 | 淋浴间按秒消耗清洁值；榨乳室播放产奶动画并按天结算；缝纫机只在夜间推进 | 榨乳动画每轮约 6 秒，但每天只产一次（据 MilkingRoomVfxDriver.cs:236-246、MilkingRoom.cs:1819-1823） |
| 5. 产出 | 乳汁进产物栏，服装进产物栏，清洁度与关押状态写回人才数据 | 缝纫机产物栏放不下时兜底进仓库或背包（据 SewingMachine.cs:1194-1212） |
| 6. 夜间结算 | 每晚统一处理逃跑、喂食、饮水、自动清洁、泌乳期递减与缝纫进度 | 每个游戏日只结算一次（据 SewingMachine.cs:1047-1058、TalentPrison.cs:3480） |

## 淋浴间

淋浴间是 3×4 的家具，内层也是 3×4 的沐浴槽（据 ShowerRoom.cs:19-25）。清洁值上限 3000（据 ShowerRoom.cs:27），清洁度最低的人才也只洗到 100 为止（据 ShowerRoom.cs:1391-1398）。

- 加水：任何水量大于 0、纯净度不低于 9600 的干净水都能倒进去，25 ml 换 1 点清洁值（据 ShowerRoom.cs:35、1073-1077、1148-1177）。脏水（铁锈水、沟渠水）会被拒绝且不消耗（据 ShowerRoom.cs:1151-1155）。
- 加日用品：牙膏、卫生纸、纸巾、洗发水、卫生棉条盒这五类日用品按自身基础价值加点，基础价值不大于 0 时保底 +1，物品会被消耗（据 ShowerRoom.cs:57、1185-1203）。
- 沐浴：把人才拖进沐浴槽即可，清洁值为 0 或槽里已有人才时不能进（据 ShowerRoom.cs:1230-1239）。沐浴期间每秒消耗 60 点清洁值，每 1 点清洁值换 1 点人才清洁度，清洁度上限 100（据 ShowerRoom.cs:33、1359-1398）。
- 夜间自动清洁：面板上有「夜间自动清洁：关」按钮，开启后每晚给囚室或淋浴间里的人才补清洁度，补多少就扣多少清洁值（据 ShowerRoom.cs:147-168、866-950）。

## 榨乳室

榨乳室是 3×4 的家具，左侧人才栏 3×4，右侧产物栏 10×4，产物栏只能取出、不能放入（据 MilkingRoom.cs:16-30、693-704）。它只接受一名人才，栏里已有人才时再拖入会被拒绝（据 MilkingRoom.cs:1965-1973）。

- 产奶资格：人才必须处于「已催乳」或泌乳期（据 MilkingRoom.cs:1801-1805、RldChemInjectors.cs:643-649）。[[redlight_injector_lactation]] 使用当天就会给「已催乳」，可立刻拖进榨乳室（据 RldChemInjectors.cs:539-541）；生育后另有 3 天泌乳期（据 PatronSystem.cs:2872）。
- 节奏：房间播放 24 帧、每帧 0.25 秒的产奶动画，播到第 22 帧时结算一次，一轮约 6 秒（据 MilkingRoom.cs:36-50、MilkingRoomVfxDriver.cs:236-246）。结算带按天去重：同一名人才一天只产一次，产过就跳过（据 MilkingRoom.cs:1819-1823）。每晚还会清掉「已产奶」与「已催乳」、把泌乳期天数减 1（据 RldChemInjectors.cs:755-774）。
- 乳汁档位：按人才的违禁等级查表，档位序号 = 3 减去违禁等级，结果夹在 0 到 3 之间（据 MilkingRoom.cs:1825-1842）。对应好运乳汁（萝莉）、（少女）、（成女）、（熟女）四档，违禁等级越高档位越幼（据 LuckyMilk.cs:66-72）。产出的乳汁价值 100、占 2×2 格，饮用后获得 3 天好运（据 LuckyMilk.cs:40-46）。
- 产物归属：产物写入右侧产物栏；写不进去时本次产奶判定失败，不消耗当天的产奶次数（据 MilkingRoom.cs:1879-1911）。

## 缝纫机

缝纫机是 3×3 的机器，内层 3×4，右侧产物栏 10×4（据 SewingMachine.cs:16-30）。每台只能安置一名人才，已有在岗人才时再拖入会被拒绝（据 SewingMachine.cs:837-840）。

- 在岗条件：必须是活着的、属于玩家的人才，且没有「已指名」（带星、当晚被客人预留）也不能上机；贩子未售出的存货同样不行（据 SewingMachine.cs:804-847）。
- 进度：进度 0 到 3（据 SewingMachine.cs:36）。每晚结算时普通人才 +1，带「裁缝」特性 +2（据 SewingMachine.cs:1102-1104）；进度到 3 就产出一件服装，余数留到下次（据 SewingMachine.cs:1105-1114）。没有在岗人才或人才死亡时进度冻结（据 SewingMachine.cs:1090-1101）。
- 产物：从所有「可缝」服装与配件里等概率抽一件，产出后直接进右侧产物栏；产物栏、仓库、背包都放不下时会被丢弃（据 SewingMachine.cs:1154-1178、1194-1212）。
- 机器数量上限：1 + 玩家拥有的存活人才数除以 5（向下取整），也就是每 5 名人才多解锁 1 台（据 SewingMachine.cs:1223-1233）。工厂拒绝超出上限的创建（据 SewingMachine.cs:186-194）。

## 囚室

囚室是 4×3 的储存类家具，内层初始 15×4（据 TalentPrison.cs:34-40）。内层只接受玩家拥有的、属于「人才」或「囚室家具」的物品（据 TalentPrison.cs:3313-3318）；牢房本身带免检标签，描述写明不会被治安部查到（据 TalentPrison.cs:141-150、468-487）。

- 升级：把金属锭拖到囚室上即可升级，先加高：高度不到 24 时高度 +1；高度到 24 后改为宽度 +1，直到 21（据 TalentPrison.cs:624-667）。上限是内层 21×24（据 TalentPrison.cs:42-44）。每次升级消耗一块金属锭（据 TalentPrison.cs:668-675）。
- 关押收益：夜里关在囚室、缝纫机或榨乳室里的人才不会掷逃跑判定；放在这些容器之外、服从低于 80 且没有免疫逃跑特性的人才，每晚按「40 减去服从除以 2」的百分比逃跑，例如服从 0 是 40%（据 TalentPrison.cs:3640-3648）。
- 夜间补给：囚室里的人才通过人才喂食器与饮水机补充食物和水分，两者都放在囚室容器树里才会被结算认领（据 TalentPrison.cs:3432-3449、3485-3630）。具体每次补多少，待补充。
- 其他夜间事项：囚室结算还负责年龄推进与毕业、升龄后重盖违禁章、清理丢失物品的人才数据（据 TalentPrison.cs:3521-3540、3678-3691）。

## 灯牌

灯牌是 2×2 的物品，图标 32×32，价值 1（据 TalentSignboard.cs:13-19、92-93）。它本身不产生产物，作用是开启红灯区的接客与招募：只有灯牌被放进展示柜，当晚才会排寻欢客（据 PatronSystem.cs:373-380）。灯牌由人才贩子第一次到场时免费送进背包，同时把 mod 标记为已开启（据 TalentTrafficker.cs:542-554、776-784）。

- 拥有判定：背包、前台、展示柜、后台四个容器里任一处有灯牌都算拥有（据 TalentSignboard.cs:120-147、180-223）。
- 展示柜判定：只看展示柜里有没有灯牌；没挂出时客人不排期（据 TalentSignboard.cs:149-175、PatronSystem.cs:373-380）。
- 灯牌不出现在贩子的货架上，只能靠首次赠送获得；重复发放会被「已拥有」检查挡下（据 TalentSignboard.cs:225-235）。

## 配套：化学制剂成型机

化学制剂成型机不在这五件房间之列，但和榨乳室、注射器同属一条生产链，摆在囚室或店里使用：3×3 的机器，售价 100（据 RedLightChemFinisher.cs:15-21）。把装有精液的容器放进液体槽，点「配置」选配方，再点「产出」（据 RedLightChemFinisher.cs:107-110、198-208）。

- 配方消耗：一小瓶“精液”2 ml、空孕催乳剂 5 ml、精神恢复剂 6 ml、必孕排卵剂 20 ml、处女膜修复剂 30 ml、永恒焕活剂 50 ml（据 RedLightChemFinisher.cs:60、RldChemInjectors.cs:45-49）。
- 产出条件：容器里必须有足够的 `redlight_semen` 精液，且所有配方都要求容器干燥、不能带水（据 RedLightChemFinisher.cs:444-464、RldChemInjectors.cs:323-325）。产出后会按液体品质评级（据 RedLightChemFinisher.cs:486-489）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 淋浴间外形与内层 | 3×4 | 否 | 据 ShowerRoom.cs:19-25 |
| 淋浴间清洁值上限 | 3000 | 否 | 据 ShowerRoom.cs:27 |
| 淋浴间售价 | 100 | 否 | 据 ShowerRoom.cs:29、TalentTrafficker.cs:968 |
| 沐浴消耗速度 | 60 清洁值/秒 | 否 | 据 ShowerRoom.cs:33、1359-1365 |
| 水换清洁值 | 25 ml = 1 点 | 否 | 据 ShowerRoom.cs:35、1162-1177 |
| 日用品保底加点 | +1 | 否 | 据 ShowerRoom.cs:1192-1194 |
| 可用水的纯净度下限 | 9600 | 否 | 据 ShowerRoom.cs:1077 |
| 淋浴间同时使用人数 | 1 | 否 | 据 ShowerRoom.cs:1230-1234 |
| 榨乳室外形 | 3×4 | 否 | 据 MilkingRoom.cs:16-18 |
| 榨乳室人才栏 | 3×4 | 否 | 据 MilkingRoom.cs:20-22、685 |
| 榨乳室产物栏 | 10×4 | 否 | 据 MilkingRoom.cs:24-26、693 |
| 榨乳室售价 | 100 | 否 | 据 MilkingRoom.cs:14、TalentTrafficker.cs:913 |
| 产奶动画 | 24 帧，0.25 秒/帧，第 22 帧结算 | 否 | 据 MilkingRoom.cs:36-50、MilkingRoomVfxDriver.cs:236-246 |
| 单名人才产奶次数 | 每天 1 次 | 否 | 据 MilkingRoom.cs:1819-1823 |
| 泌乳期长度 | 3 天 | 否 | 据 PatronSystem.cs:2872 |
| 乳汁价值 | 100 | 否 | 据 LuckyMilk.cs:40 |
| 乳汁占用格 | 2×2 | 否 | 据 LuckyMilk.cs:42-44 |
| 乳汁好运天数 | 3 天 | 否 | 据 LuckyMilk.cs:46 |
| 缝纫机外形 | 3×3 | 否 | 据 SewingMachine.cs:16-18 |
| 缝纫机内层与产物栏 | 3×4 / 10×4 | 否 | 据 SewingMachine.cs:20-30 |
| 缝纫机售价 | 100 | 否 | 据 SewingMachine.cs:14、TalentTrafficker.cs:895 |
| 缝纫进度上限 | 3 | 否 | 据 SewingMachine.cs:36 |
| 每晚进度 | +1，裁缝 +2 | 否 | 据 SewingMachine.cs:1102-1104 |
| 缝纫机数量上限 | 1 + 存活人才数/5 | 否 | 据 SewingMachine.cs:1223-1233 |
| 囚室外形 | 4×3 | 否 | 据 TalentPrison.cs:34-36 |
| 囚室内层初始尺寸 | 15×4 | 是，用金属锭升级 | 据 TalentPrison.cs:38-40 |
| 囚室内层上限 | 21×24 | 否 | 据 TalentPrison.cs:42-44 |
| 囚室单次升级 | 先 +1 高，高到 24 后 +1 宽 | 否 | 据 TalentPrison.cs:645-667 |
| 囚室售价 | 100 | 否 | 据 TalentPrison.cs:30、TalentTrafficker.cs:884 |
| 囚室外逃跑概率 | 40 - 服从/2，百分比 | 否 | 据 TalentPrison.cs:3640-3643 |
| 灯牌外形 | 2×2 | 否 | 据 TalentSignboard.cs:13-15 |
| 灯牌价值 | 1 | 否 | 据 TalentSignboard.cs:92-93 |
| 化学成型机外形 | 3×3 | 否 | 据 RedLightChemFinisher.cs:17-19 |
| 化学成型机售价 | 100 | 否 | 据 RedLightChemFinisher.cs:15、TalentTrafficker.cs:904 |
| 精液小瓶配方 | 2 ml | 否 | 据 RedLightChemFinisher.cs:60 |
| 空孕催乳剂配方 | 5 ml | 否 | 据 RldChemInjectors.cs:45 |
| 精神恢复剂配方 | 6 ml | 否 | 据 RldChemInjectors.cs:46 |
| 必孕排卵剂配方 | 20 ml | 否 | 据 RldChemInjectors.cs:47 |
| 处女膜修复剂配方 | 30 ml | 否 | 据 RldChemInjectors.cs:48 |
| 永恒焕活剂配方 | 50 ml | 否 | 据 RldChemInjectors.cs:49 |

## 相关物品

- [[redlight_prison_cell]] —— 关押人才的储存家具，可用金属锭扩容，夜间结算的容器树以它为核心。
- [[redlight_shower_room]] —— 用水和清洁日用品换清洁度，支持夜间自动清洁。
- [[redlight_milking]] —— 把已催乳或泌乳期的人才变成好运乳汁，每人每天一次。
- [[redlight_sewing]] —— 每晚推进进度，满 3 格缝出一件服装或配件。
- [[redlight_signboard]] —— 挂进展示柜后才会排寻欢客，首次由人才贩子赠送。
- [[redlight_chem_finisher]] —— 用精液按配方产出五种注射器与精液小瓶。
- [[redlight_injector_lactation]] —— 使用当天给「已催乳」，是榨乳室的主要门票。
- [[rld_lucky_milk_mature]]、[[rld_lucky_milk_adult]]、[[rld_lucky_milk_teen]]、[[rld_lucky_milk_loli]] —— 榨乳室的四档产物，饮用后 3 天好运。
- [[redlight_clothing_bride]]、[[redlight_accessory_buzz]] —— 缝纫机可能产出的服装与配件示例。

## 相关页面

- [人才系统](rld-talent.html) —— 人才的属性、状态与夜间成长，决定谁能进哪个房间。
- [客人系统](rld-patron.html) —— 灯牌挂出后的接客、报价与回头客流程。
- [红灯区](../mods/red_light_district.html) —— 本 mod 的导航页与全部物品入口。
- [物品检索器](../search.html) —— 查服装、配件、注射器与乳汁。
