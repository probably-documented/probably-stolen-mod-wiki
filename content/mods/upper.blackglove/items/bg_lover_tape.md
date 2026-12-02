---
item_id: 'bg_lover_tape'
mod: 'upper.blackglove'
usage:
  - type: 'use'
    text: '当作音乐磁带使用：mod 把自带的 lover_tape.wav 注册到这件物品的 id 上，播放时放的就是这段曲子，作者标为无名氏.'
    source: '据 Lover.cs:29-39、50'
  - type: 'story'
    text: '绝望的爱人支线第二周的报答：她上门说完台词后，把一份垃圾和这盘磁带到前柜台.'
    source: '据 Lover.cs:385-405、422-438'
  - type: 'sell'
    text: '价格 150，同时带艺术品与奢侈品标签，可以卖给识货的客人.'
    source: '据 MiscItemDirectory.cs:1338-1343 (本体按 state 0 生成)'
sources:
  - source: '爱人支线的报答'
    detail: '完成屠夫的暗杀委托、接受爱人的条件后，她连续四周上门送东西；第 2 周除了一份垃圾，还有这盘磁带.(据 Lover.cs:385-405、422-438)'
  - source: '开发者测试'
    detail: '开发代码里的「往柜台放一盘 Funeral Blues」会直接生成一件.(据 Dev.cs:350-352)'
related:
  - 'bg_bingbong'
  - 'bg_golden_idol'
  - 'bg_rare_hat'
notes: '价格 150；数据里的图标为空，游戏内用本体的 cassette5 贴图；只有爱人支线第 2 周会产出，不能购买。'
---
