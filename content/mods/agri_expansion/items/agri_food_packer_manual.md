---
item_id: 'agri_food_packer_manual'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'note-slot'
    text: '打开手动食品打包台时自动放进便签槽，机器界面上就能读；把它从槽里拿走也能当普通文件带着，再开机器会另补一份'
    source: '据 AgriFoodMachine.cs:89-100,180-193'
  - type: 'reference-pack'
    text: '便签里写清三条硬规矩：所选配方每类原料至少 6 格、每批消耗原料区里全部对应类别、成品区留不出 2×3 格时整批不做且原料保留'
    source: '据 AgriFoodMachine.cs:164,186-191;AgriFoodProduction.cs:56-72'
  - type: 'reference-value'
    text: '价格算法也写在上面：单类 ×1.1、双类 ×1.3、三类 ×1.5，基础价值超过 500 为奢侈品；热量为原料热量之和'
    source: '据 AgriFoodMachine.cs:164,186-191;AgriFoodRules.cs:58-92'
  - type: 'reference-supply'
    text: '工业化处理那段说明：选好供料农场并开启从农场补料后，只从农场仓库扣机内缺少的原料，遵守加工许可和保留量，默认关闭'
    source: '据 AgriFoodMachine.cs:164,186-191;AgriIndustry.cs:163-172'
sources:
  - source: '随机器配发'
    detail: '打开手动食品打包台时放进便签槽，代码里没有单独售卖入口（据 AgriFoodMachine.cs:89-100,180-193）'
  - source: '正文来源'
    detail: '便签正文由 ManualText 拼成，每次载入时重设一次，游戏语言切换后重读存档即换语言（据 AgriFoodMachine.cs:164,186-191）'
related:
  - 'agri_food_packer'
  - 'agri_fiber_manual'
  - 'agri_takeaway_manual'
  - 'agri_crop_handbook'
notes: '它是 DOCUMENT、价格 0，数据里没有占格尺寸；丢掉以后重开打包台还能再拿一份（据 AgriFoodMachine.cs:182-187,89-100）。'
---
