interface InfoSymbol {
    text: string; // Reference phrase where the symbol ⓘ appears
    popupText: string; // Text displayed in the popup
    isPhrase?: boolean; // For specific phrases (default: false for exact words)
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

// Function to normalize text (remove accents and symbols)
const normalizeText = (text: string): string => {
    return text
        .toLowerCase()
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '') // Remove accents
        .replace(/[^\w\s-]/g, '') // Remove symbols except hyphens and spaces
        .replace(/\s+/g, ' '); // Normalize spaces
};

// Function to find popup text based on context
export const findInfoTextForContext = (context: string): string | null => {
    if (!context || typeof context !== 'string') {
        return null;
    }

    const normalizedContext = normalizeText(context);

    // Search for specific phrases first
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

    // Search for exact words
    const wordMatch = INFO_SYMBOLS.find((symbol) => {
        if (!symbol.text || typeof symbol.text !== 'string') return false;
        return !symbol.isPhrase && normalizeText(symbol.text) === normalizedContext;
    });

    if (wordMatch) {
        return wordMatch.popupText;
    }

    return null;
};
