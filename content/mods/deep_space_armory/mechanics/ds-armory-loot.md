---
title: '军备箱、盲盒与收藏'
mod: deep_space_armory
---

*适用版本: 深空前线：可能是铁血工造(deep_space_armory) v1.5.5*

四种武器箱都是「买的时候是封着的, 第一次打开才装箱」: 必出一把枪, 再按箱子的档位塞配件与满匣, 幸运值越高越容易出贵枪和穿甲弹. 另一批收藏品 - 心意礼包、誓约证书、Q 版小人、计量官便签、兵蚁 - 不走抽取, 各有固定来源.

## 触发条件

- 触发时机: 双击箱子执行打开动作时, 先判断归属, 再补内容(据 CrateOwnershipGatePatch.cs:6-17; 据 CrateItems.cs:62-103).
- 前置条件: 箱子必须是你自己拥有的; 货架上没买下的盲盒打不开(据 CrateOwnershipGatePatch.cs:10-16).
- 前置条件: 箱子内部还是空的时候才填一次内容; 已经有东西就不再重填(据 CrateItems.cs:68-72).
- 概率与判定: 抽枪用权重表, 幸运值高时会多抽几次取最贵的一把; 弹匣的穿甲概率也随幸运值上涨(据 CrateItems.cs:255-271; 据 CrateItems.cs:231).
- 例外: 开到收藏品古董枪时只给枪, 不再塞配件与弹匣(据 CrateItems.cs:197-201).

## 运作流程

| 阶段 | 发生了什么 | 备注 |
| --- | --- | --- |
| 1. 生成箱子 | 建两个仓位: 「枪」一个槽, 「配件」一个格子 | 格子默认 4×5, 黑市大箱 5×6(据 CrateItems.cs:29-35; 据 CrateDef.cs:11-13) |
| 2. 到手 | 商人、前哨站等渠道把封着的箱子放上柜台 | 箱子带 CONTAINER 标签并忽略内部价值(据 CrateItems.cs:55-56) |
| 3. 首次打开 | 记录当前幸运值, 然后填充 | 幸运值写进 `GW_CRATE_SPAWN_LUCK_INT`(据 CrateItems.cs:92-97) |
| 4. 抽枪 | 按池子权重抽 1 次, 幸运够高就抽 2 到 3 次取最贵 | 抽几次 = 1 + 幸运/50, 上限 3(据 CrateItems.cs:255-271) |
| 5. 塞配件 | 数量在箱子的区间里随机, 幸运每 50 点再加最多 2 个 | 从 21 种配件里循环取(据 CrateItems.cs:202-230; 据 CrateItems.cs:15-20) |
| 6. 塞弹匣 | 按箱子的匣数区间随机, 每匣随机普通/加长、普通弹/穿甲弹 | 穿甲概率 = 箱子基础值 + 幸运/10, 封顶 95(据 CrateItems.cs:231-251) |
| 7. 开完降价 | 打开过的箱子价值直接改成 50 | 货架上没买的箱子仍显示目录价(据 CrateOpenLuckPatch.cs:9-14; 据 CrateShelfPricePatch.cs:7-20) |
| 8. 首次开箱重摇 | 如果开箱时幸运比装箱时高, 清空重填一次 | 只重摇一次, 用 `GW_CRATE_LUCK_REROLLED` 挡住(据 CrateItems.cs:133-177) |

规则要点:

- 四个箱子都保证出一把枪, 区别在枪池、配件数与穿甲率(据 CratesContent.cs:13-126).
- 黑市小箱的池子最杂: 19 把枪里既有现代枪也有古董枪, 92 式权重 40 最高(据 CratesContent.cs:25-46).
- 黑市大箱池子最小但最贵: 8 把枪, BFG 9000 权重 0.4, WA2000 权重 1.2(据 CratesContent.cs:60-70).
- 革命军箱 14 把、治安部箱 12 把, 都是本枪系的主力枪(据 CratesContent.cs:82-124).
- 幸运值 100 以上时, 弹匣数量上限再 +1(据 CrateItems.cs:232).
- 配件池里既有本 mod 的配件, 也有原版的导轨、握把、枪托、脚架等(据 CrateItems.cs:15-20).
- 箱子首开时会把箱子临时标成已拥有再还原, 避免填充过程被归属检查拦住(据 CrateItems.cs:88-102).

## 数值一览

| 数值 | 默认值 | 能否修改 | 来源 |
| --- | --- | --- | --- |
| 黑市武器箱价格 / 内部格子 | 280 / 4×5 | 否 | 据 CratesContent.cs:19; 据 CrateDef.cs:11-13 |
| 黑市大武器箱价格 / 内部格子 | 780 / 5×6 | 否 | 据 CratesContent.cs:52-54 |
| 革命军武器盲盒价格 / 内部格子 | 550 / 4×5 | 否 | 据 CratesContent.cs:76 |
| 治安部武器盲盒价格 / 内部格子 | 620 / 4×5 | 否 | 据 CratesContent.cs:104 |
| 黑市小箱穿甲率 / 匣数 / 配件数 | 10% / 1-2 / 2-3 | 否 | 据 CratesContent.cs:20-24 |
| 黑市大箱穿甲率 / 匣数 / 配件数 | 40% / 2-3 / 3-5 | 否 | 据 CratesContent.cs:55-59 |
| 革命军箱穿甲率 / 匣数 / 配件数 | 25% / 1-2 / 2-3 | 否 | 据 CratesContent.cs:77-81 |
| 治安部箱穿甲率 / 匣数 / 配件数 | 30% / 1-2 / 2-3 | 否 | 据 CratesContent.cs:105-109 |
| 抽枪次数 | 1 + 幸运/50, 上限 3 | 由幸运决定 | 据 CrateItems.cs:257 |
| 配件数量加成 | 幸运/50, 上限 2 | 由幸运决定 | 据 CrateItems.cs:202 |
| 穿甲率加成 | 幸运/10, 上限 +15 | 由幸运决定 | 据 CrateItems.cs:231 |
| 穿甲率封顶 | 95% | 否 | 据 CrateItems.cs:231 |
| 高幸运匣数加成 | 幸运 ≥ 100 时 +1 | 由幸运决定 | 据 CrateItems.cs:232 |
| 开完的箱子价值 | 50 | 否 | 据 CrateOpenLuckPatch.cs:13 |
| 铁血心意礼包 | 4×4, 内含誓约之证与兵蚁 | 否 | 据 GiftBox.cs:22-59 |
| 兵蚁 | 5×4, 吸引力 +100 | 否 | 据 GuardAnt.cs:10; 据 GuardAnt.cs:18-25 |
| 治安部勤务背包 | 价值 300, 打开后 6×6 | 否 | 据 SecLoot.cs:18-32; 据 SecLoot.cs:66-70 |
| 治安部警徽 | 价值 260, 占 1×1 | 否 | 据 SecLoot.cs:34-52 |
| 誓约之证 | 2×2, 价值 0 | 否 | 据 OathContent.cs:14 |
| 誓约证书 | 2×2, 价值 0, 重要物品 | 否 | 据 OathService.cs:164-188 |
| 刽子手(Q 版) | 4×4, 价值 0 | 否 | 据 ChibiPet.cs:21-33 |
| 计量官便签 | 价值 0, 可双击打开便签 | 否 | 据 MetrologyCard.cs:15-52 |

### 收藏品与固定来源

| 物品 | 内容或作用 | 来源 |
| --- | --- | --- |
| 铁血心意礼包 | 左格 2×2 放誓约之证, 右格 5×4 放兵蚁 | 据 GiftBox.cs:29-35; 据 GiftBox.cs:80-99 |
| 兵蚁 | 持有即给店铺吸引力 +100, 不能被丢进垃圾桶 | 据 GuardAntAttractivenessPatch.cs:8-16; 据 TerminalTrashPatch.cs:6-12 |
| 治安部勤务背包 | 买下后自动展开成 6×6 背包 | 据 SecLoot.cs:54-78 |
| 誓约证书 | 誓约后按人形生成, 不可出售, 标记为重要物品 | 据 OathService.cs:149-150; 据 OathService.cs:178-186 |
| 刽子手(Q 版) | 会自己动的小人, 可承接 A 结局后的誓约 | 据 ChibiPet.cs:21-33; 据 OathContent.cs:21-29 |
| 计量官便签 | 写着号码 7714 的手写便签 | 据 MetrologyPhone.cs:22; 据 MetrologyCard.cs:26-42 |

## 相关物品

- [[gw_crate_black_small]] —— 黑市武器箱, 池子最杂的一档.
- [[gw_crate_black_large]] —— 黑市大武器箱, 唯一能开出 BFG 9000 的箱子.
- [[gw_crate_rev]] —— 革命军武器盲盒, 9×39 一线的主要来源.
- [[gw_crate_sec]] —— 治安部武器盲盒, 含 HK416、HK417 与 AUG.
- [[gw_gift_ironblood]] —— 铁血心意礼包, 一份誓约之证加一只兵蚁.
- [[gw_guard_ant]] —— 兵蚁, 店里最省事的吸引力来源.
- [[gw_sec_backpack]] —— 治安部勤务背包, 展开后是 6×6 容器.
- [[gw_sec_badge]] —— 治安部警徽, 中级违禁品.
- [[gw_oath_token]] —— 誓约之证, 礼包的左格就是它.
- [[gw_oath_certificate]] —— 誓约证书, 与证不是同一件东西.
- [[gw_chibi_executioner]] —— 刽子手 Q 版小人, 誓约的第二种用法.
- [[gw_metrology_card]] —— 计量官的便签, 记着电话 7714.

## 相关页面

- [枪械、弹匣与配件](ds-armory-guns.html) —— 箱子里的枪与弹匣按什么规则匹配.
- [制造与打印](ds-armory-craft.html) —— 配方拿不到的枪只能从箱子与商人处补.
- [铁血工造与人形来访](ds-armory-visitors.html) —— 兵蚁、礼包与誓约证书的发放时机.
- [深空前线：可能是铁血工造](../mods/deep_space_armory.html) —— mod 导航页.
