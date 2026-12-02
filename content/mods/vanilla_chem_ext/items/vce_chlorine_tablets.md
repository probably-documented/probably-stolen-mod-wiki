---
item_id: 'vce_chlorine_tablets'
mod: 'vanilla_chem_ext'
usage:
  - type: 'craft'
    text: '在化学制剂成型机里选中「消毒片」配方,产物槽放一只纯氯气罐(罐内氯气不少于 100 毫升),输出时从气罐抽走氯气压成片;配方不要求原料干燥。'
    source: '据 ChlorineTablets.cs:7-11,17-26;ChemFinisherCanisterOutputPatch.cs:11-21;ChemFinisherCanisterTransferPatch.cs:9-24'
  - type: 'process'
    text: '压好的片不会以「消毒片」留在物品栏:系统评分时立刻换成原版一盒净水片(water_tablet_container),并生成 9 片净水片,每片分到成型片药物含量的 1/9。'
    source: '据 ChlorineTablets.cs:77-114;ChlorineTabletsGradePatch.cs:9-21'
  - type: 'limit'
    text: '气罐不是纯氯气时成型机直接判定不能输出;消毒片也不计入实验室纯度成就的判定,不会被当成一次「纯」的化学产物。'
    source: '据 ChemFinisherCanisterOutputPatch.cs:11-21;ChlorineTabletsAchievementPatch.cs:6-13'
sources:
  - source: '化学制剂成型机'
    detail: '以电解食盐水得到的氯气为原料,100 毫升氯气压成一份消毒片,随即装盒;氯气装在空气罐里送进产物槽,没有别的获取途径。(据 ChlorineTablets.cs:7-26,77-114;zh.csv:448-449)'
related:
  - 'vce_gas_canister'
  - 'vce_electrolyzer'
  - 'vce.advanced_chem_guide'
  - 'vce.electrolysis_notes'
notes: '价格 50;HOUSEHOLD_GOOD;图标和尺寸沿用原版净水片盒,数据里没有独立尺寸;成型配方固定耗 100 毫升氯气,正常玩法里只作为中间产物出现。(据 ChlorineTablets.cs:53-58;ChemFinisherCanisterOutputPatch.cs:13-17)'
---
