---
item_id: 'te_moisture_box'
mod: 'tobacco_expansion'
usage:
  - type: 'use'
    text: '双击打开当箱子用：以原版储物舱为模板，每页 12×12 格，雪茄、干烟叶、烟丝和鲜烟叶都能塞进去。'
    source: '据 MoistureBox.cs:20-40;Localization/zh.csv:517'
  - type: 'process'
    text: '盒内的雪茄、干烟叶和烟丝过夜不受潮，鲜烟叶暂停自然风干；已经带上的潮湿和瑕疵会如实保留。'
    source: '据 NightProcessing.cs:80-89;MoistureBox.cs:76-90'
  - type: 'limit'
    text: '用原版储物舱扩容套件可再加页，补丁把可用的扩容槽固定为 1 个；物品说明写的是每页 12×12、最多 5 页。'
    source: '据 MoistureBoxExpansionPatch.cs:9-18;Localization/zh.csv:517'
sources:
  - source: '辰子香烟商店'
    detail: '摆在辰子香烟商店的固定货位上，标价 750，不随声望补货数量变化。(据 TobaccoShopLayout.cs:127;MoistureBox.cs:9)'
related:
  - 'te_cigar'
  - 'te_dry_tobacco'
  - 'te_tobacco_shred'
  - 'te_tobacco_leaf'
  - 'te_tobacco_dryer'
notes: '价格 750，占 3×2 格，数据里没有品类；内部容量 12×12 起步，外观可在新旧两版贴图间切换。(据 MoistureBox.cs:9-13,38-39,47-74)'
---
