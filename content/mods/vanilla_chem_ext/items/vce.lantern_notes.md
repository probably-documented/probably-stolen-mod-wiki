---
item_id: 'vce.lantern_notes'
mod: 'vanilla_chem_ext'
usage:
  - type: 'learn'
    text: '第 1-2 步做辣酯: 搅拌机接液体容器, 加若干空心灯搅成辣椒素; 取下容器放加热板, 加 4 倍体积的酒精, 加热到 50°C 以上让辣椒素转成辣酯; 酒精不足 4 倍会产物理污染物, 比例 =(4 − 酒精/辣椒素)/4, 每份辣椒素消耗 0.1 份酒精; 酒精沸点 78°C, 温度过高会损耗, 保持在 50-78°C。'
    source: '据 zh.csv:271-272(lantern_1, lantern_2);Lantern.cs:70-78,420-444'
  - type: 'learn'
    text: '第 3-4 步成型: 可选先用滤水器除去物理污染物; 容器放进蒸发器并装能量电池, 等第二天蒸干酒精; 必须干透后再放进化学制剂成型机选「失能剂」, 每瓶要 2 毫升辣酯, 可选成分光谱仪查纯度。'
    source: '据 zh.csv:273-274(lantern_3, lantern_4);Lantern.cs:118-127'
  - type: 'learn'
    text: '附录: 空心灯种子由卡特尔小贩出售; 一年生, 收获返还一颗种子, 耗养分多且根系会污染种植水; 失能剂是合法商品, 上层区和治安部里采购医疗品或武器的顾客会买, 雇佣兵也常有意向, 下层区、革命军和普通人拒收; 向上层区或治安部售出时按 成交价×纯度×5 冲减治安档案罪名, 罪名清零后每满 100 点再降 1 点调查进度。'
    source: '据 zh.csv:275-278(lantern_5..lantern_8);Lantern.cs:28-42'
sources:
  - source: '进阶化学手册'
    detail: '手册的「失能剂制取笔记」一章收录同一篇正文, 共用 lantern_* 键; 手册价 200, 化学家开局自带。(据 GuideBook.cs:443-447;GuideBook.cs:2304-2322)'
  - source: '展示台'
    detail: '独立笔记物品只在展示台出现, 正常玩法不流通; 手册里有同样的章节。(据 ShowcaseKit.cs:408-421)'
related:
  - 'vce_chili'
  - 'vce_chili_seed'
  - 'vce_incapacitant_vial'
  - 'vce_cartel_pack_alcohol'
  - 'vce.advanced_chem_guide'
notes: '价格 400,DOCUMENT 品类;克隆原版 handnote,正文与手册同名章节共用 lantern_* 键,共 8 行。(据 HandNote.cs:15,36-38;Notes.cs:83-90)'
---
