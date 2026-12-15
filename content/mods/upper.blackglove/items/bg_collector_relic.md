---
item_id: 'bg_collector_relic'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '持有即生效：SecData.CommitCrime 结算罪证金额时按 85% 四舍五入（-15%）；放在店内库存、背包或容器里都算持有，不消耗；同时有佛珠手链且犯罪 id 命中佛珠的分类时，佛珠 -50% 优先，不再叠加红头骨。'
    source: '据 RelicEvidencePatch.cs:21-47;Contraband.cs:800-803'
  - type: 'story'
    text: '辰辰的「窃取藏品」任务里花 1500 让手下用仿品交差，任务成功后真品会留在店里；也可在任务进行中的夜里去收藏者宅邸夜袭，摸到的第一件战利品就是它。'
    source: '据 LuxuryDealer.cs:498-516;ChenOps.cs:95-108,262-310;HeistLocation.cs:165-219;JewelHeist.cs:201-205,511-522'
  - type: 'limit'
    text: '没有挂使用回调，不能主动使用；带 LUXURY_ITEM 与 IMPORTANT_ITEM 标签，描述里的证据减少 15% 就是 CommitCrime 乘 0.85。'
    source: '据 Contraband.cs:683-715,2257-2320;RelicEvidencePatch.cs:38-47'
sources:
  - source: '辰辰的「窃取藏品」任务（调包真品）'
    detail: '辰辰首次见面后，信用点达到 8000 的次日会带着「窃取藏品」上门；接受后手下会来问交付方式，花 1500 可做仿品并把真品留下（ChenFake=1）；当晚在相关服务面板成功派人窃取后，任务成功交付时额外生成 1 件红头骨藏品，放前柜台，放不下进背包.(据 LuxuryDealer.cs:137-182,189-207,498-516,518-531,626-705;ChenOps.cs:95-108,262-310)'
    probability: '条件限定：接受任务并花 1500 做仿品'
  - source: '收藏者宅邸夜袭'
    detail: '接受「窃取藏品」任务后（ChenQuestStage=1）快速交通系统会登记收藏者宅邸 bg_collector_loc；夜里到站触发 JewelHeist.OpenCollector，掉落战利品时若 CollectorMode 且这趟还没掉过，则第一件固定是红头骨藏品（每趟只掉一次），所有夜袭战利品还会挂 STOLEN_TAG 热度 30.(据 HeistLocation.cs:165-219;JewelHeist.cs:201-205,511-522,592-600)'
    probability: '每趟首件一次'
related:
  - 'bg_prayer_beads'
  - 'bg_shell_fossil'
  - 'bg_chen_card'
  - 'bg_chen_treasure'
notes: '价格 2000，占 2×2 格；创建时克隆原版奢侈品模板并禁用 FOOD/DRINK/MEDICAL，打开 LUXURY_ITEM 与 IMPORTANT_ITEM；图鉴里虽未导出这两个标签，源码会持续补挂奢侈品标签.(据 Contraband.cs:400-483,683-715,2257-2320)'
---
