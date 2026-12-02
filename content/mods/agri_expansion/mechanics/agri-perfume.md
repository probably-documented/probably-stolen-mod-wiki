---
title: 香水（原料、配方与成品效果）
mod: agri_expansion
---

*适用版本：深空当铺／可能是牧场物语（agri_expansion）v2.0.12*

香水线把种出来的作物压成香料，再在调香机上按「香气等级」配成 25 款有实际用途的成品香水，剩下配不出标准的装成只能卖钱的自调香水。整套流程分三段：三台不耗电的原料机（干燥机、润化机、萃取机）把作物做成粉末、油膏、精华；调香机每排投三份原料，隔夜出一瓶；成品拿到柜台对当前顾客喷，改变交易、预算、阵营好感、犯罪与明天的客源（据 AgriPerfumeManualText.cs:40；据 README:10）。

整条线归在升级树的「香水工艺」下，模块副标题写作 Hydroponic（据 AgriPerfumeAccess.cs:30）。

## 触发条件

- 触发时机：在升级树购买「香水工艺」（`agri_expansion.PERFUMERY`）后，系统把三台原料机、一台调香机和一本说明书放进住处（据 AgriPerfumeAccess.cs:27-39；据 AgriPerfumeAccess.cs:54）。
- 前置条件：该节点的前置是 `RETIRED_FARMER`，费用 800（据 AgriPerfumeAccess.cs:31；据 AgriPerfumeAccess.cs:35）。
- 入手途径：解锁时一次性发放；之后缺机器可以去博士柜台补购，已拥有就不再上架（据 AgriPerfumeAccess.cs:54；据 AgriPerfumeAccess.cs:80-92）。
- 原料机不耗电、即时处理；只有调香机要过夜并消耗电力（据 AgriPerfumeManualText.cs:40；据 AgriPerfumeProcessor.cs:260；据 AgriPerfumeMachines.cs:375）。
- 概率与判定：调香这一步没有概率，投料顺序决定反应，选品按固定优先级（据 AgriPerfumeRules.cs:129-227）。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 压香料 | 作物投进原料机，按尺寸累计加工进度，满 100 出一份 | 小株 5、普通 10、大株 20、巨大 30，余量留到下次；品种分别记账（据 AgriPerfumeRules.cs:102-105；据 AgriPerfumeProcessor.cs:309） |
| 2. 精加工（可选） | 润化机用碱液把某一种香气升或降一级；萃取机用酸液把某一种香气整条去掉 | 每份 10 mL，至少留一种香气，液体不足就停机（据 AgriPerfumeProcessor.cs:304；据 AgriPerfumeRules.cs:242-265） |
| 3. 调配 | 调香机一排三个格位，左→右依次反应，得出一份香气档案 | 先 1 与 2 反应，结果再与 3 反应；第二步的反应类型仍看原始第 2、3 份的形态（据 AgriPerfumeRules.cs:207；据 AgriPerfumeManualText.cs:48） |
| 4. 定款 | 用香气档案比对 25 份验收标准，先选复杂款，再选出厂价高的 | 都不达标就装成自调香水（据 AgriPerfumeRules.cs:216-227） |
| 5. 定品质 | 基础／纯净／完美三档，只影响价格，不影响效果 | 多一味杂香就掉回基础档（据 AgriPerfumeRules.cs:229-240；据 AgriPerfumeManualText.cs:44） |
| 6. 出货 | 每排每轮出一瓶，放进成品区，耗电 16，隔夜来收 | 每件化学模组多开一排，最多五排，不加电耗（据 AgriPerfumeMachines.cs:127；据 AgriPerfumeRules.cs:97-100） |
| 7. 使用 | 拿到柜台对当前顾客使用，一瓶五次 | 也有的款只作商品出售，没有使用效果（据 AgriPerfumeItems.cs:135；据 AgriPerfumeDescriptions.cs:7） |

规则要点：

- 香气只有八种，顺序固定为花朵、青草、果实、蜜甜、木质、辛辣、烟熏、金属（据 AgriPerfumeRules.cs:8-10）。
- 三种原料形态用字母记：粉末 A（form 0）、油膏 B（form 1）、精华 C（form 2）（据 AgriPerfumeCatalog.cs:9-56；据 AgriPerfumeItems.cs:107）。
- 原料共 48 种，来自 24 种作物；多数作物能出两种形态，铁果与韧棉只有粉末、塑脂荚只有油膏，止血藤、磁流花、荧光莓三种三态齐全（据 AgriPerfumeCatalog.cs:7-57）。
- 同一款原料只有香气档案与「是否精加工」都相同才能叠放（据 AgriPerfumeItems.cs:79）。
- 调香机只认 `MODULE_TYPE_CHEM` 的化学模组，模组槽最多放 4 件；配方说明书或便利贴可以插进备注槽（据 AgriPerfumeMachines.cs:394；据 AgriPerfumeMachines.cs:396；据 AgriPerfumeMachines.cs:378）。
- 调香机与三台原料机都是 3×3 格、品类为机器（据 AgriPerfumeMachines.cs:265；据 AgriPerfumeMachines.cs:268）。

### 反应规则

每一步先合并香气（同味取较高等级），再按两份原料的形态选一种反应（据 AgriPerfumeRules.cs:129-136；据 AgriPerfumeManualText.cs:48）。

| 形态组合 | 反应 | 结果 |
| --- | --- | --- |
| AA（粉末＋粉末） | 无反应 | 保留合并结果 |
| AB／BA（粉末＋油膏） | 中和 | 共有的香气取两边等级的差值 |
| AC／CA（粉末＋精华） | 衬托 | 最弱香气减 1，最强香气加 1；只有一种香气时不变 |
| BB（油膏＋油膏） | 叠加 | 共有的香气等级相加 |
| BC／CB（油膏＋精华） | 融合 | 按融合表扣减一对香气，换成第三种 |
| CC（精华＋精华） | 冲突 | 保留香气并标上腐烂 |

- 衬托的并列顺序是 花朵→青草→果实→蜜甜→木质→辛辣→烟熏→金属，最弱与最强都取靠前者；两者选中同一种时先减后加，等于不变（据 AgriPerfumeRules.cs:161-177；据 AgriPerfumeManualText.cs:52）。
- 融合表六组，自上而下取第一组同时存在的香气：花朵＋青草→果实、花朵＋辛辣→蜜甜、青草＋烟熏→木质、果实＋木质→花朵、蜜甜＋木质→烟熏、辛辣＋金属→青草；两种来源各扣同样的量，产物取该量与自己原等级中的较高者（据 AgriPerfumeRules.cs:65-73；据 AgriPerfumeRules.cs:179-192）。
- 每一步最多融合一组，不连续套用整张表；换上位置会改变结果（据 AgriPerfumeManualText.cs:50；据 AgriPerfumeManualText.cs:48）。
- 一旦出现冲突，整瓶带「腐烂Ⅰ」标记，价格减半，品质只能是基础档（据 AgriPerfumeRules.cs:195-197；据 AgriPerfumeRules.cs:283-287）。

### 定款与品质

- 选款：把 25 款功能香水按「复杂款优先、再按出厂价从高到低」排序，第一个所有香气都达到下限的就是成品；全不达标回落到自调香水（据 AgriPerfumeRules.cs:216-227）。
- 复杂款指晚宴、私藏、冷铬，以及晨市之后的全部款（据 AgriPerfumeRules.cs:84-95）。
- 品质：达到下限即基础；只含要求的香气、强度可以更高是纯净；只含要求的香气且每种强度正好是完美（据 AgriPerfumeRules.cs:229-240）。
- 价格：功能款按出厂价乘 1.0／1.25／1.5，取整（据 AgriPerfumeRules.cs:267-272）。
- 自调香水按浓度计价：200 起，每种香气加「权重 × 等级 ×（等级＋1）÷ 2」，上限 1200，向下取十位；八种香气的权重依次是 14、8、10、16、12、18、22、26（据 AgriPerfumeRules.cs:12；据 AgriPerfumeRules.cs:276-281）。

### 原料与三台原料机

- 干燥机（`agri_scent_dryer`）出粉末 A，润化机（`agri_scent_softener`）出油膏 B，萃取机（`agri_scent_extractor`）出精华 C（据 AgriPerfumeMachines.cs:224；据 AgriPerfumeMachines.cs:226；据 AgriPerfumeManualText.cs:40）。
- 只有润化机与萃取机有「精加工」开关：润化机每份花 10 mL 碱液，把指定香气升或降一级；萃取机每份花 10 mL 酸液，把指定香气整条抹掉，且必须至少留一种（据 AgriPerfumeProcessor.cs:66-76；据 AgriPerfumeProcessor.cs:260）。
- 普通工艺不消耗液体；液体不足会暂停并保留原料与进度（据 AgriPerfumeProcessor.cs:260；据 AgriPerfumeProcessor.cs:304-315）。
- 原料只接受同品种作物：一台机器里只按第一个能识别的品种开工（据 AgriPerfumeProcessor.cs:294）。
- 清空设备要把「清空」点两次确认：未处理的作物退回产出栏，剩余进度丢弃，液体容器保留（据 AgriPerfumeProcessor.cs:407-411）。
- 原料单价固定 30，占 2×2 格，品类是材料（据 AgriPerfumeItems.cs:74-77）。

### 成品香水

- 成品 id 为 `agri_perfume_<序号>`，占 2×3 格，品类是奢侈品，价格等于出厂价（据 AgriPerfumeItems.cs:28；据 AgriPerfumeItems.cs:125-132）。
- 功能款有 5 次使用次数，单次价值按整瓶价除以 5 折算到剩余次数上（据 AgriPerfumeItems.cs:135；据 AgriPerfumeItems.cs:186-199）。
- 违禁款共 10 款（晚宴、私藏、冷铬、密约、觅梦、锁痕、忘忧、醉乡、暗流、新光），带 2 级违禁标记（据 AgriPerfumeDescriptions.cs:19-26；据 AgriPerfumeItems.cs:128-131）。
- 部分款有使用前提：温室花露要当前顾客还没有被香水影响过、且交易加成未到 15%；晚宴要求交易加成未到 30%；甜果与私藏要求该顾客按预算结算且预算档还没吃满；干木要求阵营还没有好感记录；冷铬要求顾客正在卖货、未被禁用、本次来访还没刷新过且记下了存货（据 AgriPerfumeEffects.cs:142-179）。
- 环境类香水有每日限制：晨市每天一次；密约、锁痕要求当前犯罪大于 0；拾光、觅梦按当前幸运是否已高于 20／50 来判断；忘忧要求调查进度大于 0；醉乡随时可用；五款阵营香水同一天只保留最后一种；彩霞七款要求对应供货人已解锁且当天还没约过（据 AgriPerfumeWorld.cs:210-248；据 AgriPerfumeManualText.cs:46）。

### 成品效果一览

价格与验收标准见左，效果文字取自游戏内说明书同源的描述表（据 AgriPerfumeRules.cs:28-63；据 AgriPerfumeRules.cs:35-63；据 AgriPerfumeDescriptions.cs:7-9）。

| 序号 | 名称 | 出厂价 | 验收下限（香气等级） | 效果 |
| --- | --- | --- | --- | --- |
| 0 | 温室花露香水 | 300 | 花朵3 / 青草2 | 与当前顾客的交易收益提高 15% |
| 1 | 甜果香水 | 340 | 果实3 / 蜜甜2 | 当前顾客初始预算增加 50% |
| 2 | 干木香水 | 380 | 木质3 / 烟熏2 | 当前顾客所属阵营好感 +5，每次来访一次 |
| 3 | 晚宴香水 | 420 | 花朵5 / 果实3 / 蜜甜2 | 交易收益提高 30%（违禁） |
| 4 | 私藏香水 | 460 | 蜜甜2 / 木质5 / 烟熏4 | 初始预算增加 100%（违禁） |
| 5 | 冷铬香水 | 500 | 辛辣3 / 金属5 | 刷新当前顾客的出售货物，每次来访一次（违禁） |
| 6 | 自调香水 | 见计价公式 | 无 | 只作商品出售，没有使用效果 |
| 7 | 晨市香水 | 540 | 青草3 / 果实2 / 蜜甜3 | 下一个营业日多 2 名普通顾客，每日一次 |
| 8 | 密约香水 | 700 | 木质4 / 辛辣2 / 烟熏3 | 犯罪积累 −1500，最低 0，可连用（违禁） |
| 9 | 拾光香水 | 580 | 花朵2 / 青草3 / 蜜甜2 | 幸运 +20，持续 3 天，同类取高 |
| 10 | 觅梦香水 | 780 | 花朵2 / 辛辣3 / 烟熏3 | 幸运 +50，持续 3 天，同类取高（违禁） |
| 11 | 锁痕香水 | 900 | 木质4 / 辛辣1 / 金属4 | 犯罪积累 −3000，最低 0，可连用（违禁） |
| 12 | 忘忧香水 | 860 | 花朵3 / 青草3 / 果实2 | 调查进度 −20，最低 0，可连用（违禁） |
| 13 | 醉乡香水 | 820 | 蜜甜5 / 木质3 / 烟熏3 | 之后 3 夜新增犯罪积累 −50%，续期不叠加（违禁） |
| 14 | 荒行香水 | 620 | 青草3 / 木质3 / 烟熏2 | 明天多 1 名下层区顾客，普通客偏向该阵营 |
| 15 | 浮金香水 | 740 | 花朵3 / 果实3 / 蜜甜4 | 明天多 1 名上层区顾客，普通客偏向该阵营 |
| 16 | 铁痕香水 | 700 | 木质2 / 辛辣3 / 金属3 | 明天多 1 名治安顾客，普通客偏向该阵营 |
| 17 | 暗流香水 | 660 | 果实2 / 木质3 / 烟熏3 | 明天多 1 名黑市顾客，普通客偏向该阵营（违禁） |
| 18 | 新光香水 | 660 | 花朵2 / 辛辣2 / 烟熏3 | 明天多 1 名革命顾客，普通客偏向该阵营（违禁） |
| 19 | 彩霞·青穗香水 | 940 | 花朵4 / 青草3 / 蜜甜2 / 木质2 | 已结识的水培商人明天加访一次 |
| 20 | 彩霞·归巢香水 | 980 | 青草3 / 果实2 / 蜜甜4 / 木质2 | 已结识的畜牧商人明天加访一次 |
| 21 | 彩霞·望汐香水 | 1020 | 青草3 / 果实2 / 木质3 / 金属3 | 已结识的水产商人明天加访一次 |
| 22 | 彩霞·锻火香水 | 1140 | 木质3 / 辛辣3 / 烟熏2 / 金属3 | 已结识的枪械商人明天加访一次 |
| 23 | 彩霞·析晶香水 | 1080 | 花朵2 / 蜜甜2 / 辛辣4 / 金属3 | 已结识的化学商人明天加访一次 |
| 24 | 彩霞·锈迹香水 | 900 | 青草2 / 木质4 / 烟熏3 / 金属2 | 已结识的废品商人明天加访一次 |
| 25 | 彩霞·百闻香水 | 1200 | 花朵2 / 果实3 / 辛辣3 / 金属2 | 已结识的杰克逊博士明天加访售货一次 |

效果侧的几个口径：

- 交易加成与预算加成都按当前顾客算：交易款把顾客的香水影响档写成 1 或 2，预算款把预算档推到 50 或 100，实际加钱 = 顾客初始预算 ×（新档 − 旧档）÷ 100（据 AgriPerfumeEffects.cs:203-235；据 AgriPerfumeVisitRules.cs:51-58）。
- 幸运取高不叠加，同款可以续期，弱香不能给强香续期（据 AgriPerfumeWorldState.cs:41-49；据 AgriPerfumeManualText.cs:46）。
- 醉乡只对新添的犯罪减半，旧账不倒扣，重复使用只刷新 3 夜期限（据 AgriPerfumeWorld.cs:273；据 AgriPerfumeWorldState.cs:91-96）。
- 阵营香水：明天多一位该阵营客人，并把当前在场的普通顾客按 `RNG.Roll(80)` 逐位替换成该阵营；再换另一款会整组替换，只留最后一种（据 AgriPerfumeWorld.cs:345-365；据 AgriPerfumeManualText.cs:46）。这个 80 的判定语义（百分比还是权重）在本体里，待补充。
- 彩霞七款各对应一位供货人，同一位每天只加请一次，不同供货人可以一起请；已约好或根本不认识的不会浪费（据 AgriPerfumeWorld.cs:367-375；据 AgriPerfumeManualText.cs:46）。

### 操作步骤

1. 买下「香水工艺」，收下三台原料机、调香机和《香水工艺说明书》。
2. 把作物拖进对应的原料机：想拿粉末去干燥机，油膏去润化机，精华去萃取机；同品种大小株可以混着凑进度，十件普通作物出一份（据 AgriPerfumeManualText.cs:42）。
3. 需要改香气时开「精加工」：润化机选一种香气并决定升降，接上装碱液的容器；萃取机选一种香气抹掉，接酸液；每份各扣 10 mL（据 AgriPerfumeProcessor.cs:210-234；据 AgriPerfumeProcessor.cs:260）。
4. 到调香机装电池，按左→右把三份原料放进同一排；界面会实时显示两步反应名与当前香气，排数不够就先插化学模组（据 AgriPerfumeMachines.cs:104-117；据 AgriPerfumeMachines.cs:396）。
5. 确认香气达标后过夜；每轮 16 电，一排一瓶，成品落进右侧成品区（据 AgriPerfumeMachines.cs:127；据 AgriPerfumeMachines.cs:149-150）。
6. 想复现某款：翻说明书的验收单页，上面列的是每款的香气下限，不是配方；除温室花露给了完整示例（两份空气藻粉末＋一份止血藤精华），其余要自己试（据 AgriPerfumeManualText.cs:42；据 AgriPerfumeManualText.cs:46）。
7. 成品拿去柜台对当前顾客使用；自调香水直接上架卖（据 AgriPerfumeEffects.cs:182-253；据 AgriPerfumeDescriptions.cs:7）。

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 香水工艺解锁费用 | 800 | 否 | 据 AgriPerfumeAccess.cs:31 |
| 香水工艺前置节点 | `RETIRED_FARMER` | 否 | 据 AgriPerfumeAccess.cs:35 |
| 解锁赠送 | 干燥机、润化机、萃取机、调香机、说明书 | 否 | 据 AgriPerfumeAccess.cs:54 |
| 原料机售价 | 350 | 否 | 据 AgriPerfumeMachines.cs:266 |
| 调香机售价 | 650 | 否 | 据 AgriPerfumeMachines.cs:266 |
| 机器占格 | 3×3 | 否 | 据 AgriPerfumeMachines.cs:265 |
| 原料种类 | 48 种 | 否 | 据 AgriPerfumeCatalog.cs:7-57 |
| 原料形态 | 粉末 0／油膏 1／精华 2 | 否 | 据 AgriPerfumeCatalog.cs:9；据 AgriPerfumeItems.cs:107 |
| 原料基础价值 | 30 | 否 | 据 AgriPerfumeItems.cs:77 |
| 原料占格 | 2×2 | 否 | 据 AgriPerfumeItems.cs:74 |
| 每份原料所需加工进度 | 100 | 否 | 据 AgriPerfumeProcessor.cs:309 |
| 作物尺寸贡献 | 小 5／普通 10／大 20／巨大 30 | 否 | 据 AgriPerfumeRules.cs:102-105 |
| 精加工液体消耗 | 每份 10 mL 碱液或酸液 | 否 | 据 AgriPerfumeProcessor.cs:260 |
| 精加工改动幅度 | 升或降 1 级；或抹掉 1 种香气 | 否 | 据 AgriPerfumeRules.cs:242-265 |
| 香气种类 | 8 种 | 否 | 据 AgriPerfumeRules.cs:8 |
| 验收标准数 | 25 款功能香水 + 自调香水 | 否 | 据 AgriPerfumeRules.cs:75-82；据 README:10 |
| 功能香水出厂价区间 | 300–1200 | 否 | 据 AgriPerfumeRules.cs:28-33 |
| 香水占格 | 2×3 | 否 | 据 AgriPerfumeItems.cs:125 |
| 每瓶使用次数 | 5 | 否 | 据 AgriPerfumeItems.cs:135 |
| 违禁款数 | 10 款 | 否 | 据 AgriPerfumeDescriptions.cs:19-26 |
| 违禁等级 | 2 级 | 否 | 据 AgriPerfumeItems.cs:128-131 |
| 调香机每轮耗电 | 16 | 否 | 据 AgriPerfumeMachines.cs:127；据 AgriPerfumeMachines.cs:375 |
| 调香机排数 | 1 + 化学模组数，上限 5 | 插化学模组 | 据 AgriPerfumeRules.cs:97-100 |
| 化学模组上限 | 4 件 | 否 | 据 AgriPerfumeMachines.cs:396 |
| 每排投料格 | 3 份，左→右处理 | 否 | 据 AgriPerfumeMachines.cs:328-338；据 AgriPerfumeManualText.cs:48 |
| 调香机成品区 | 6×8 | 否 | 据 AgriPerfumeMachines.cs:344 |
| 融合组合数 | 6 组 | 否 | 据 AgriPerfumeRules.cs:65-73 |
| 品质价格倍率 | 基础 ×1／纯净 ×1.25／完美 ×1.5 | 由香气档案决定 | 据 AgriPerfumeRules.cs:229-240；据 AgriPerfumeRules.cs:267-272 |
| 自调香水计价 | 200 + Σ 权重×等级×(等级+1)÷2，上限 1200，取十位 | 由香气档案决定 | 据 AgriPerfumeRules.cs:276-281 |
| 香气计价权重 | 花朵 14／青草 8／果实 10／蜜甜 16／木质 12／辛辣 18／烟熏 22／金属 26 | 否 | 据 AgriPerfumeRules.cs:12 |
| 腐烂折价 | 价格减半，品质压到基础 | 否 | 据 AgriPerfumeRules.cs:283-287；据 AgriPerfumeRules.cs:231 |
| 交易收益加成 | 15%／30% | 否 | 据 AgriPerfumeDescriptions.cs:7 |
| 初始预算加成 | +50%／+100% | 否 | 据 AgriPerfumeDescriptions.cs:7；据 AgriPerfumeVisitRules.cs:51-58 |
| 阵营好感加成 | +5，每次来访一次 | 否 | 据 AgriPerfumeEffects.cs:216 |
| 幸运加成与时长 | +20／+50，3 天 | 否 | 据 AgriPerfumeDescriptions.cs:7；据 AgriPerfumeWorldState.cs:43-49 |
| 犯罪削减量 | 1500／3000 | 否 | 据 AgriPerfumeWorld.cs:265 |
| 调查进度削减量 | 20 | 否 | 据 AgriPerfumeWorld.cs:270 |
| 醉乡持续 | 3 夜，新增犯罪减 50% | 否 | 据 AgriPerfumeWorld.cs:273；据 AgriPerfumeWorldState.cs:91-96 |
| 晨市额外顾客 | 2 名普通顾客，每日一次 | 否 | 据 AgriPerfumeWorld.cs:332-343 |
| 阵营客替换判定 | 逐位 `RNG.Roll(80)`，另加 1 名指定阵营客 | 否 | 据 AgriPerfumeWorld.cs:355-362 |

## 相关物品

- [[agri_scent_dryer]] —— 干燥机，把作物烘成粉末（形态 A）。
- [[agri_scent_softener]] —— 润化机，出油膏（形态 B），可精加工升降香气。
- [[agri_scent_extractor]] —— 萃取机，出精华（形态 C），可精加工抹掉香气。
- [[agri_scent_blender]] —— 香水制作机，三份一排出瓶，每轮 16 电。
- [[agri_perfume_manual]] —— 香水工艺说明书，13 页，含反应表、融合表与全部验收单。
- [[agri_scent_air_algae_powder]] —— 空气藻粉末，说明书示例配方的前两份。
- [[agri_scent_hemostatic_vine_essence]] —— 止血藤精华，示例配方的第三份，负责衬托。
- [[agri_perfume_0]] —— 温室花露香水，入门款，交易收益 +15%。
- [[agri_perfume_6]] —— 自调香水，达不到任何标准时的兜底成品，只作商品。
- [[agri_perfume_25]] —— 彩霞·百闻香水，最贵的一款，只请杰克逊博士。

## 相关页面

- [种植与作物](agri-crops.html) —— 48 种香料的原料作物都从这里来。
- [料理与餐包](agri-cooking.html) —— 同一套作物与尺寸分档的另一条加工线。
- [深空当铺／可能是牧场物语](../mods/agri_expansion.html) —— mod 导航页，其余机制线从这里进入。
