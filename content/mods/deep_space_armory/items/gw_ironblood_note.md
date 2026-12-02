---
item_id: 'gw_ironblood_note'
mod: 'deep_space_armory'
usage:
  - type: 'story'
    text: '代理人的订货剧情：代理人对大家好感 ≥20 且累计到访 ≥3 次后排定，次日他到店把采购单送到店里；当天没赶上（没开店或没走完对白）会把预约顺延到下一个开店日。'
    source: '据 AgentStory.cs:132-149、AgentStory.cs:201-218、IronbloodDialogue.cs:180'
  - type: 'use'
    text: '在格子里点开走原版便签面板（HANDNOTE_TITLE/BODY/SIGN 三段都是本地化文本，字体编号 1）；这张单子的面板右下会多出「提交采购单」按钮，只有它自己的界面会显示。'
    source: '据 AgentStory.cs:165-199、AgentNoteButtonPatch.cs:24-63、AgentNoteButtonPatch.cs:113-115'
  - type: 'order'
    text: '提交时只从后桌清点材料：processed_milk 2、gun_part 2、metal_ingot 3；缺一件就只提示差料、不扣东西；凑齐后扣料转入道谢阶段，第二天代理人上门道谢并发 box_tampon 1、neuroactive_perfume 1、pack_condom 2。'
    source: '据 AgentStory.cs:292-356、AgentStory.cs:238-258、AgentStory.cs:260-265'
  - type: 'limit'
    text: '价值 0、类型只有 DOCUMENT，不能当商品卖；提交只认后桌那一格，放进仓库或带在身上都不计数。'
    source: '据 AgentStory.cs:165-175、AgentStory.cs:306-324'
sources:
  - source: '代理人（订货日）'
    detail: '代理人的常规到访是每 7 天余 2，剧情解锁后额外排一次订货日；对白第 3 段结束时把单子生成出来，并尝试放到柜台，柜台放不下才依次退到后桌、仓库与夜间仓（据 Suppliers.cs:513-560、Suppliers.cs:2704-2713、AgentStory.cs:220-236、Delivery.cs:8-45）。'
related:
  - 'gw_machine_parts'
  - 'gw_machine_cnc'
  - 'gw_chip_ironblood_1'
  - 'gw_item_ironblood_sign'
notes: '价格 0、无外形字段（沿用原版便签贴图 Items/items_misc/handnote）；带 IMPORTANT_TAG，便签正文是「碳酸代乳 ×2 / 枪械零件 ×2 / 金属锭 ×3」，署名「代理人」（据 AgentStory.cs:165-191、zh.csv gw.agent.note.*）。后两项材料正好是配件制造机与机床的产物，做单子前先备料。'
---
