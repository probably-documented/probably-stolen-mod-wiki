---
item_id: 'dsc_clinic_manual_mantis'
mod: 'DeepSpaceClinic_InventoryTest'
usage:
  - type: 'learn'
    text: '双击翻页：材料页仍是碘伏、洞巾、手术电锯、固定钉 4 件，加螳螂刀本体和麻醉品；术区写的是肩关节而不是前臂，麻醉纯度同样要求 90%。'
    source: '据 TestMod.cs:15625-15630、15898、16138-16139'
  - type: 'process'
    text: '流程与大猩猩手臂同一条：电锯切离整条手臂、义体接头拖上断面、三组数字／符号接线求和、等自动就位、固定钉闭合；手册的步骤到固定钉为止，没有单独的刀刃校准或缝合一节。'
    source: '据 TestMod.cs:16138-16146'
  - type: 'limit'
    text: '准备区放错义体时开台会被拦下并提示「义体与需求不兼容」；这本手册对应的是螳螂刀，换上别的手臂义体不会开始手术。'
    source: '据 TestMod.cs:11117-11125'
sources:
  - source: '维克托夜间诊所'
    detail: '收徒后 200 C 上架；螳螂刀原胚 1000 C、成型义体 1100 C，原胚同样要求医疗声望 40 起。(据 TestMod.cs:15398-15410、ViktorShopCatalog.cs:72、78、95)'
  - source: '测试台领取'
    detail: '「领取测试手册与收纳盒」把包含这本在内的义体手册一次发齐，只对测试存档有意义。(据 TestMod.cs:5907-5925、20115-20118)'
related:
  - 'dsc_test_implant_mantis'
  - 'dsc_clinic_mold_mantis'
  - 'dsc_test_supply_saw'
  - 'dsc_clinic_manual_gorilla'
  - 'dsc_clinic_instrument_case'
notes: '200 C、占 2×2；螳螂刀成型标准价 1100 C，原胚 1000 C；成色 3 级不算违禁，4 级起算；手术难度按成色（0–1 简单、2–3 困难、4 专家），接线时限随之变成 60／50／40 秒（据 ClinicPricing.cs:34、47-54、BasicForge.cs:49-51、227-246、TestMod.cs:16143）。'
---
