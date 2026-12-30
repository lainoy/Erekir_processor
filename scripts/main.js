// Advanced Processor — отдельный LogicBlock для Эрекира.
// Создаётся как самостоятельный блок; стандартный Logic Processor не изменяется.
const Objectives = Packages.mindustry.game.Objectives;
const mod = Vars.mods.getMod("advanced-processor");
Vars.content.setCurrentMod(null);

const advancedProcessor = extend(LogicBlock, "advanced-processor", {
    displayDescription(){
        return this.description;
    }
});

Vars.content.setCurrentMod(mod);
advancedProcessor.minfo.mod = mod;

// Точная копия логических характеристик стандартного Logic Processor.
advancedProcessor.instructionsPerTick = Blocks.logicProcessor.instructionsPerTick;
advancedProcessor.range = Blocks.logicProcessor.range;
advancedProcessor.size = 2;

// Рецепт Advanced Processor.
advancedProcessor.requirements = ItemStack.with(
    Items.graphite, 300,
    Items.silicon, 400,
    Items.phaseFabric, 150,
    Items.surgeAlloy, 200,
    Items.beryllium, 250,
    Items.oxide, 100,
    Items.carbide, 200
);

advancedProcessor.category = Category.logic;
advancedProcessor.buildVisibility = BuildVisibility.shown;
advancedProcessor.buildTime = 8 * 60;
advancedProcessor.health = Blocks.logicProcessor.health;
advancedProcessor.schematicPriority = Blocks.logicProcessor.schematicPriority;
advancedProcessor.region = Core.atlas.find("advanced-processor");
// Показывать блок на Эрекире и в его базе данных.
advancedProcessor.shownPlanets.add(Planets.erekir);
advancedProcessor.databaseTabs.add(Planets.erekir);

// Технологическое древо: Large Canvas -> Advanced Processor.
// Дополнительное условие: необходимо высадиться на Crossroads.
Events.on(ContentInitEvent, () => {
    const node = new TechTree.TechNode(
        Blocks.largeCanvas.techNode,
        advancedProcessor,
        advancedProcessor.researchRequirements()
    );
    node.objectives.add(new Objectives.OnSector(SectorPresets.crossroads));
});

// Особый локаль-режим router: заменяем все непустые символы значком маршрутизатора.
if(Core.settings.getString("locale") == "router"){
    const toRouter = s => String(s).replace(/\S/g, String.fromCharCode(63630));
    advancedProcessor.localizedName = toRouter("Advanced Processor");
    advancedProcessor.description = toRouter(
        "A logic processor for Erekir with the same capabilities as the standard Logic Processor."
    );
}
