---
item_id: 'agri_fiber_manual'
mod: 'agri_expansion'
title: ''
usage:
  - type: 'note-slot'
    text: '打开纤维加工机时自动放进便签槽，机器界面上一眼能读；把它拿走再开机器会另补一份'
    source: '据 AgriFiberMachine.cs:87-104,220-233'
  - type: 'reference-mode'
    text: '便签开头讲塑脂成型与六种加工模式，并把每份配方、基础价值和每轮耗电写清：默认 10 电、过夜或涡轮生产、成功才扣电'
    source: '据 AgriFiberMachine.cs:204,220-233;AgriFiberRules.cs:8-50'
  - type: 'reference-quality'
    text: '布料品质与规格修正也写在上面：质量每 100% 升一级，小／大／巨大原料分别减 20、加 20、加 50 个百分点，最低普通、最高完美'
    source: '据 AgriFiberMachine.cs:204;AgriFiberRules.cs:57-90'
  - type: 'reference-supply'
    text: '工业化处理段落：可开从农场补料并选供料农场，只扣机内缺少的原料，遵守加工许可和保留量，默认关闭'
    source: '据 AgriFiberMachine.cs:204,330-334;AgriIndustry.cs:163-172'
sources:
  - source: '随机器配发'
    detail: '打开纤维加工机时放进便签槽，代码里没有单独售卖入口（据 AgriFiberMachine.cs:87-104,220-233）'
  - source: '正文来源'
    detail: '正文由 ManualText 拼成，载入时重设，切换语言后重读存档即换语言（据 AgriFiberMachine.cs:204,226-231）'
related:
  - 'agri_fiber_processor'
  - 'agri_food_packer_manual'
  - 'agri_takeaway_manual'
  - 'agri_crop_handbook'
notes: '它是 DOCUMENT、价格 0，数据里没有占格尺寸；丢掉不影响机器继续加工，重开机器可再拿（据 AgriFiberMachine.cs:222-227,87-104）。'
---
