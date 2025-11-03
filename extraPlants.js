// extraPlants.js

const extraPlantsData = {
    protocols: {
        banana: {
            name: "Banana",
            protocol: [
                "Select healthy suckers from disease-free banana plants",
                "Wash with detergent and running water for 15 minutes",
                "Dip in 70% ethanol for 1 minute",
                "Sterilize with 0.1% HgCl2 for 10 minutes",
                "Rinse 3–4 times with sterile distilled water",
                "Culture explants on MS + 5 mg/L BAP + 1 mg/L IAA",
                "Incubate at 26°C, 16-hour photoperiod",
                "Subculture every 4 weeks for shoot proliferation",
                "Transfer to MS + 1 mg/L IBA for rooting",
                "Harden in greenhouse for 3–4 weeks"
            ],
            references: [
                "Cronauer, S.S., & Krikorian, A.D. (1984). Multiplication of Musa from excised stem tips. Annals of Botany, 53(3), 321–328."
            ],
            images: [
                { url: "https://via.placeholder.com/200/FFD700/000000?text=Banana", caption: "Banana Plant" },
                { url: "https://via.placeholder.com/200/ADFF2F/000000?text=Shoot+Culture", caption: "Shoot Culture" }
            ]
        },
        aloe: {
            name: "Aloe Vera",
            protocol: [
                "Select healthy shoots of Aloe vera",
                "Wash thoroughly with running water and detergent",
                "Immerse in 70% ethanol for 30 seconds",
                "Sterilize with 0.1% HgCl2 for 8 minutes",
                "Rinse 4–5 times with sterile distilled water",
                "Culture explants on MS + 2 mg/L BAP + 0.5 mg/L NAA",
                "Maintain at 25°C with 16/8 light-dark cycle",
                "Subculture every 30 days",
                "Root shoots on MS + 1 mg/L IBA",
                "Harden for 2–3 weeks in greenhouse"
            ],
            references: [
                "Hashemabadi, D., & Kaviani, B. (2008). Rapid micropropagation of Aloe vera via shoot multiplication. African Journal of Biotechnology, 7(12), 1899–1902."
            ],
            images: [
                { url: "https://via.placeholder.com/200/90EE90/000000?text=Aloe+Vera", caption: "Aloe Vera" },
                { url: "https://via.placeholder.com/200/32CD32/000000?text=Shoot+Culture", caption: "Shoot Culture" }
            ]
        }
    },
    contaminationProtocols: {
        banana: {
            revisedSteps: [
                "Use 0.1% HgCl2 for 12 minutes for better sterilization",
                "Add 100 mg/L cefotaxime to culture medium",
                "Use 0.2% Bavistin as antifungal treatment",
                "UV sterilize laminar flow cabinet for 30 minutes"
            ],
            tips: "Banana explants often harbor endophytic microbes — repeat sterilization if contamination persists."
        },
        aloe: {
            revisedSteps: [
                "Use 0.5% NaOCl for 10 minutes instead of HgCl2",
                "Add 50 mg/L streptomycin to MS medium for 2 weeks",
                "Reduce humidity to limit fungal contamination"
            ],
            tips: "Aloe tissues exude mucilage — avoid over-watering and keep media slightly drier."
        }
    }
};
// Merge with existing mockData if available
if (typeof mockData !== 'undefined') {
    Object.assign(mockData.protocols, extraPlantsData.protocols);
    Object.assign(mockData.contaminationProtocols, extraPlantsData.contaminationProtocols);
}
