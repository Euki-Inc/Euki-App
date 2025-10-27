interface InfoSymbol {
    text: string; // Frase de referencia donde aparece el símbolo ⓘ
    popupText: string; // Texto que se muestra en el popup
    isPhrase?: boolean; // Para frases específicas (default: false para palabras exactas)
}

export const INFO_SYMBOLS: InfoSymbol[] = [
    {
        text: 'de telesalud?',
        popupText:
            'Telesalud (a veces llamada "telemedicina") es donde las personas utilizan la tecnología (un teléfono, una computadora, una tableta, etc.) para conectarse con un proveedor que prescribirá píldoras abortivas.',
        isPhrase: true,
    },
    {
        text: 'meeting with the provider over telehealth?',
        popupText:
            'Telehealth (sometimes called “telemedicine”) is where, people use technology (a phone, computer, tablet, etc.) to get connected to a provider will prescribe the medication abortion pills.',
        isPhrase: true,
    },
    {
        text: 'con el proveedor por telesalud',
        popupText:
            'Telesalud (a veces llamada "telemedicina") es donde las personas utilizan la tecnología (un teléfono, una computadora, una tableta, etc.) para conectarse con un proveedor que prescribirá píldoras abortivas.',
        isPhrase: true,
    },
    {
        text: 'like to meet with the provider via telehealth?',
        popupText:
            'Telehealth (sometimes called “telemedicine”) is where, people use technology (a phone, computer, tablet, etc.) to get connected to a provider will prescribe the medication abortion pills.',
        isPhrase: true,
    },
];

// Función para normalizar texto (remover tildes y símbolos)
const normalizeText = (text: string): string => {
    return text
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remover tildes
        .replace(/[^\w\s-]/g, '') // Remover símbolos excepto guiones y espacios
        .replace(/\s+/g, ' '); // Normalizar espacios
};

// Función para encontrar el texto del popup basado en el contexto
export const findInfoTextForContext = (context: string): string | null => {
    if (!context || typeof context !== 'string') {
        return null;
    }

    const normalizedContext = normalizeText(context);

    // Buscar por frases específicas primero
    const phraseMatch = INFO_SYMBOLS.find((symbol) => {
        if (!symbol.text || typeof symbol.text !== 'string') return false;

        if (symbol.isPhrase) {
            const symbolNormalized = normalizeText(symbol.text);
            return normalizedContext.includes(symbolNormalized);
        }
        return false;
    });

    if (phraseMatch) {
        return phraseMatch.popupText;
    }

    // Buscar por palabras exactas
    const wordMatch = INFO_SYMBOLS.find((symbol) => {
        if (!symbol.text || typeof symbol.text !== 'string') return false;
        return !symbol.isPhrase && normalizeText(symbol.text) === normalizedContext;
    });

    if (wordMatch) {
        return wordMatch.popupText;
    }

    return null;
};
