export interface ExtractResult {
    allergenek: {
        gluten: boolean;
        tojas: boolean;
        rak: boolean;
        hal: boolean;
        foldimogyoro: boolean;
        szoja: boolean;
        tej: boolean;
        diofelek: boolean;
        zeller: boolean;
        mustar: boolean;
    };
    tapertek: {
        energia: string;
        zsir: string;
        szenhidrat: string;
        cukor: string;
        feherje: string;
        natrium: string;
    };
}