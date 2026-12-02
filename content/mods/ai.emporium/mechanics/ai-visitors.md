---
title: '访客与名片（15 位 AI 常客、预算与电话预约）'
mod: ai.emporium
---
*适用版本: AI 商栈：可能是熟客(ai.emporium) v1.3.81*

15 位 AI 拟人访客各有自己的收购标签、带货清单、预算与出现档位; 第一次见面递一张名片, 拨名片上的号码能约她次日上门, 齿轮里可以逐位改开关、概率和预算。

## 触发条件

- 触发时机: 每天开店生成客人时判定, 与普通客人共用同一个队列; 每日 AI 访客上限默认 2 位, 设成 0 就不再生成 AI 访客 (据 AiScheduler.cs:47-57、AiSettings.cs:101-102)。
- 首访保底: 第 4 天起若一位 AI 都没见过, 先无条件塞一位; 之后每位从 `MinDay + 2` 起保底来一次, 仍受每日上限限制 (据 AiScheduler.cs:63-88)。
- 前置条件: 该位开关为开、概率不为 0、天数达到 `MinDay`、不在名片预约中、距上次来访已满自己的冷却, 且不在 Claude 的证书限制里 (据 AiScheduler.cs:118-146)。
- Claude: 柜台没有展示鉴定证书时不会来 (据 AiScheduler.cs:132-135)。
- 概率与判定: 档位 1/2/3 的基础概率分别是 25%/20%/15%, 再按该访客所属派系的声望加 `声望/10`(夹在 -10 到 +15), 合计夹在 1% 到 60% (据 AiScheduler.cs:166-181)。
- 逐位覆盖: 齿轮里给某位填了概率就完全按填的值判定, 不再走档位与声望公式 (据 AiScheduler.cs:166-170、AiSettings.cs:105-106)。
- DeepSeek 例外: 剧情需要她到店或她正在离店期时, 调度器会把她从随机池里摘出去 (据 AiScheduler.cs:120-127)。

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 开店排队 | 生成客人时先看每日上限, 再按注册表顺序逐位判定 | 上限只数 AI 访客, 原版客人不受影响 (据 AiScheduler.cs:53-57) |
| 2. 首访保底 | 全局一位没见过时先保底一位; 之后每位在 `MinDay + 2` 起保底一次 | 只对概率仍是默认值的角色生效 (据 AiScheduler.cs:63-88) |
| 3. 随机判定 | 每位按概率单独掷骰, 名额满了就停 | 有角色填了自定义概率时名单会先打乱, 顺序不固定 (据 AiScheduler.cs:89-114) |
| 4. 到店 | 按原型建客人: 收购型带收购标签与预算, 鉴定型摆出待估物品, 枪匠型开改枪订单 | 预算与标签在建客人时写入 (据 AiClientFactory.cs:163-226) |
| 5. 交易 | 收购标签对不上、品类被挑剔、水不够干净、属于重要物品或刚卖给她的货, 都会被拒收 | 拒绝发生在原版判定之后 (据 AiBuyFilter.cs:53-99) |
| 6. 给名片 | 第一次见面说完开场白就递一张 `ai_card_<id>`; 已经拿过就不再给 | 背包放不下会留到下次见面 (据 AiArrivalHooks.cs:12-31、AiCards.cs:14-52) |
| 7. 电话预约 | 拨号后把本人排进次日队列, 记下呼叫日; 冷却未过会回绝并报剩余天数 | 预约成功当天不会再来 (据 AiCards.cs:227-302) |
| 8. 预约到店 | 预约日到店后清掉预约记录, 队列与冷却同步到电话簿 | 当天没轮到她则顺延到下次开门 (据 AiCards.cs:120-159、AiPhones.cs:171-182) |

规则要点:

- 预算 = `基础预算 + 每日预算 × 天数`, 先夹在 50 到 3000, 再乘全局预算百分比与逐位预算百分比 (据 AiSpec.cs:223-235、AiSettings.cs:179-182)。
- 收购标签直接进客人的 `clientBuyingTagList`; 收购 `TOOL` 的还会额外收电流转换器 (据 AiClientFactory.cs:185-193)。
- 挑水: 带 `WATER` 或 `WATER_RATION` 的客人只收纯净度 9800 到 10000 的整瓶水, 空瓶和脏水不收; 除非同一件物品还匹配别的收购标签 (据 AiBuyFilter.cs:14-34、AiClientFactory.cs:189)。
- 挑剔品类直接拒收: 过期、拆封、二手、凹陷、锈蚀、寒酸等, 每位各不相同 (据 AiBuyFilter.cs:81-92、AiRegistry.cs 各条 `Picky`)。
- 不买文档与重要物品, 也不回购自己刚卖给你的货 (据 AiBuyFilter.cs:36-51、AiBuyFilter.cs:67-70)。
- 带货: 按 `SellItems` 或 `SellTypes` 抽货, 件数从 `SellMin` 到 `SellMax` 随天数增长, 批发折扣按 `WholesalePct` 结算 (据 AiStockQuantity.cs:10-31、AiClientFactory.cs:198-201)。
- 电话冷却默认 3 天, 可调 1 到 7; 关掉冷却开关就等于 0 (据 AiSettings.cs:84-95、AiSettings.cs:156-157)。
- 预约只把本人排到次日, 不占每日 AI 上限的名额; 已在队伍里时会直接回「我在队伍里」 (据 AiCards.cs:260-268、AiCards.cs:274-295)。
- Grok 的改枪订单是另一条线: 需要枪匠开局或持枪许可, 且先做过一次普通交易; 普通来访时有一半概率换成订单来访 (据 AiClientFactory.cs:19-26、AiClientFactory.cs:104-128、AiScheduler.cs:187)。
- Claude 走鉴定而不是收购: 没有预算条, 齿轮里只给「鉴定件数」; 默认 -1 表示每次随机摆 2 到 4 件 (据 AiClientFactory.cs:329-359、AiSettings.cs:172-175、ClaudeAppraisalOffer.cs:131-143)。
- 齿轮里每位一个分组, 用角色原名; 可调开关、概率、预算百分比、进货大类、指定货单、带货件数; 件数填 0 就是不带货, 填 -1 回到默认 (据 AiSettings.cs:158-175、AiSettings.cs:184-195)。
- 名片只在设置里「给名片」开着时发; 号码在游戏加载时一次性注册, 拿到名片后联系人标为已认识 (据 AiSettings.cs:151、AiPhones.cs:86-126、AiPhones.cs:171-182)。

## 数值一览

全局:

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 每日 AI 访客上限 | 2 | 是, 0 到 15 | 据 AiSettings.cs:101-102、AiSettings.cs:152 |
| 全局首访保底日 | 第 4 天 | 否 | 据 AiScheduler.cs:63-75 |
| 逐位首访保底起点 | `MinDay + 2` | 否 | 据 AiScheduler.cs:83 |
| 基础出现概率 | 档位 1 25%, 档位 2 20%, 档位 3 15% | 是, 逐位 0 到 100; -1 用档位公式 | 据 AiScheduler.cs:172、AiSettings.cs:105-106 |
| 派系声望修正 | `声望/10`, 夹在 -10 到 +15 | 否 | 据 AiScheduler.cs:174-179 |
| 单次判定概率上限 | 60% | 否 | 据 AiScheduler.cs:179 |
| 预算公式上下限 | 50 到 3000 | 否 | 据 AiSpec.cs:223-235 |
| 全局预算倍率 | 100% | 是, 10% 到 500% | 据 AiSettings.cs:153 |
| 逐位预算倍率 | 100% | 是, 10% 到 500% | 据 AiSettings.cs:167 |
| 给名片 | 开 | 是 | 据 AiSettings.cs:151 |
| 电话冷却 | 3 天 | 是, 1 到 7 天 | 据 AiSettings.cs:156-157 |
| 预约到店 | 次日 | 否 | 据 AiCards.cs:277、AiCards.cs:295 |
| 允许他模组货 | 关 | 是 | 据 AiSettings.cs:154 |

15 位访客:

| 访客 | 档位/概率 | 首日 | 基础 + 每日预算 | 冷却 | 收购 | 带货 | 来源 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Claude | 3 / 15% | 15 | 600 + 15 | 6 天 | 工具、通行卡; 鉴定委托 | 无, 摆待估物品 | 据 AiRegistry.cs:9-27 |
| DeepSeek | 1 / 25% | 3 | 120 + 6 | 3 天 | 食物、饮水、饮料、日用品 | 无 | 据 AiRegistry.cs:30-49 |
| Gemini | 3 / 15% | 15 | 700 + 16 | 5 天 | 通行卡、补给箱、工具 | 奢侈品、零食、加工食品 | 据 AiRegistry.cs:52-75 |
| GLM | 2 / 20% | 8 | 350 + 11 | 4 天 | 食物、日用品、工具 | 医药、麻醉品、化学物资 | 据 AiRegistry.cs:78-101 |
| GPT | 3 / 15% | 15 | 900 + 20 | 6 天 | 奢侈品、通行卡、零食 | 能量电池、耗材、扩容套件 | 据 AiRegistry.cs:104-126 |
| Grok | 2 / 20% | 10 | 400 + 12 | 5 天 | 奢侈品、零食、加工食品、枪械、弹药、违禁品 | 改枪订单 | 据 AiRegistry.cs:128-148 |
| 千问 | 2 / 20% | 8 | 300 + 10 | 4 天 | 奢侈品、书籍、酒水; 同款只收一次 | 日用精品、香水、净水用品 | 据 AiRegistry.cs:150-176 |
| MiMo | 2 / 20% | 8 | 260 + 9 | 4 天 | 工具、药品 | 电池、模块、材料 | 据 AiRegistry.cs:178-200 |
| 豆包 | 1 / 25% | 3 | 140 + 7 | 3 天 | 药品、工具 | 日用品、食品 | 据 AiRegistry.cs:202-230 |
| Kimi | 2 / 20% | 8 | 320 + 10 | 4 天 | 奢侈品、通行卡、材料; 拒收磁带 | 酒水、旧磁带 | 据 AiRegistry.cs:232-256 |
| MiniMax | 2 / 20% | 8 | 300 + 10 | 4 天 | 食品、药品、饮水 | 工具 | 据 AiRegistry.cs:258-279 |
| Seed | 1 / 25% | 3 | 160 + 8 | 3 天 | 食物、日用品、药品 | 各类种子 | 据 AiRegistry.cs:281-302 |
| Llama | 1 / 25% | 3 | 100 + 5 | 3 天 | 食物、饮水、饮料 | 废品、材料 | 据 AiRegistry.cs:304-325 |
| Mistral | 3 / 15% | 15 | 600 + 14 | 5 天 | 零食、加工食品、奢侈品 | 酒水、加工食品 | 据 AiRegistry.cs:327-349 |
| 混元 | 2 / 20% | 8 | 340 + 10 | 4 天 | 奢侈品、药物、武器 | 彩票、刮刮卡 | 据 AiRegistry.cs:351-365 |

电话簿默认号码 (号码被原版占用时会顺延到下一个空号):

| 访客 | 号码 | 联系人标签 | 来源 |
| --- | --- | --- | --- |
| Claude | 314 | 鉴定委托 | 据 AiPhones.cs:12、AiPhones.cs:319 |
| DeepSeek | 2048 | 食物日用收购; 同住后「探班与补给」, 边界室友「室友换货」 | 据 AiPhones.cs:13、AiPhones.cs:337-343 |
| Gemini | 1206 | 通行卡与补给箱 | 据 AiPhones.cs:14、AiPhones.cs:321 |
| GLM | 6200 | 药品交易 | 据 AiPhones.cs:15、AiPhones.cs:322 |
| GPT | 1130 | 奢侈品与电子件 | 据 AiPhones.cs:16、AiPhones.cs:323 |
| Grok | 3140 | 交易／改枪 | 据 AiPhones.cs:17、AiPhones.cs:324 |
| 千问 | 2572 | 酒与收藏品 | 据 AiPhones.cs:18、AiPhones.cs:325 |
| MiMo | 7000 | 电池与模块 | 据 AiPhones.cs:19、AiPhones.cs:326 |
| 豆包 | 115 | 日用补给 | 据 AiPhones.cs:20、AiPhones.cs:327 |
| Kimi | 10000 | 酒与磁带 | 据 AiPhones.cs:21、AiPhones.cs:328 |
| MiniMax | 4560 | 工具与补给 | 据 AiPhones.cs:22、AiPhones.cs:329 |
| Seed | 36000 | 种子农资 | 据 AiPhones.cs:23、AiPhones.cs:330 |
| Llama | 31405 | 废料换粮 | 据 AiPhones.cs:24、AiPhones.cs:331 |
| Mistral | 807 | 酒与食品 | 据 AiPhones.cs:25、AiPhones.cs:332 |
| 混元 | 13000 | 彩票与刮刮卡 | 据 AiPhones.cs:26、AiPhones.cs:333 |

> Claude 的 600 + 15 只写在注册表里, 鉴定委托实际不设预算条; 上表按注册表口径列出。

## 相关物品

- [[ai_trade_guide]] —— 十五位常客的收购偏好与带货种类都记在这本对照表里。
- [[ai_glm_card_folio]] —— 深紫封皮的名片夹, 10×10 格, 专门收名片和文档。
- [[ai_card_claude]] —— 拿到后电话簿里 314 这条联系人标为已认识, 对应鉴定委托。
- [[ai_card_grok]] —— 改枪订单和普通收货都从这个联系人进入。
- [[ai_card_qwen]] —— 只收没见过的货的那位, 预约时最好先想好带什么。
- [[ai_card_deepseek]] —— 普通来访是食物日用收购, 买下产业房后标签会换成探班或换货。

## 相关页面

- [DeepSeek 剧情](ai-deepseek.html) —— 同一位访客的第一章, 会把她的到访从随机池里单独抽出来。
- [AI 商栈：可能是熟客](../mods/ai.emporium.html) —— mod 导航页, 物品总览和其余说明从这里进。
- [玩法扩展](../sections/gameplay-extensions.html) —— 本 mod 所在的分区。
