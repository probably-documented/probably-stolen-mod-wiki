---
item_id: 'te_tobacco_shred'
mod: 'tobacco_expansion'
usage:
  - type: 'craft'
    text: '放进制烟机烟丝区, 烟纸区配 2 张卷烟纸（散装或整盒都行）, 成品区出 1 包基础烟, 耗 4 电；果味提取液、药品另算。'
    source: '据 Machines.cs:326-386;Localization/zh.csv:64'
  - type: 'craft'
    text: '走雪茄线时 4 份烟丝配 1 片大干烟叶, 同样 4 电；烟丝或茄衣受潮都会让出来的雪茄带瑕疵。'
    source: '据 Machines.cs:434-493'
  - type: 'process'
    text: '过夜必受潮, 潮气会一路传下去: 受潮烟丝制出的烟价值降 30% 且瑕疵不可修复, 想干净就先用烘干机去潮。'
    source: '据 NightProcessing.cs:82-86;Machines.cs:379;Rules.cs:368-371'
  - type: 'process'
    text: '受潮后能回烘干机原料区, 整批一次耗 6 电, 出来还是烟丝、只把潮气清零。'
    source: '据 Machines.cs:495-510、550'
sources:
  - source: '切丝'
    detail: '干烟草用刀具切出来: 普通干烟叶 1 份（xuxu 小刀 2 份）、大干烟叶 4 份（8 份）、迷你干烟叶 0 份（1 份）, 每份都继承原料的潮气。(据 ToolActions.cs:293-306;Rules.cs:354-366)'
related:
  - 'te_dry_tobacco'
  - 'te_dry_tobacco_large'
  - 'te_cigarette_machine'
  - 'te_rolling_paper'
  - 'te_cigar'
  - 'te_tobacco_dryer'
notes: '价格 10, 占 2×2 格；一份烟丝做一包烟, 卷雪茄要 4 份。(据 ItemDefinitions.cs:16;Machines.cs:326-331、437-449)'
---
