import { InfoPopup } from '@/src/components/InfoPopup';
import { findInfoTextForContext } from '@/src/constants/infoSymbols';
import { INTERNAL_LINKS } from '@/src/constants/internalLinks';
import { useNavigation } from '@react-navigation/native';
import React, { useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import HTMLView from 'react-native-htmlview';
//TODO:consider usingreact-native-render-html instead of react-native-htmlview

interface HtmlRenderProps {
    htmlText: string;
    style?: any;
}

export const HtmlRender: React.FC<HtmlRenderProps> = ({ htmlText, style }) => {
    const navigation = useNavigation();
    const [popupVisible, setPopupVisible] = useState(false);
    const [popupText, setPopupText] = useState('');

    const normalizeText = (text: string): string => {
        return text
            .toLowerCase()
            .trim()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[^\w\s-]/g, '')
            .replace(/\s+/g, ' ');
    };

    const findLinkForText = (
        text: string,
        context?: string
    ): { path: string; params?: any } | null => {
        if (!text || typeof text !== 'string') {
            return null;
        }

        const normalizedText = normalizeText(text);
        const normalizedContext = context ? normalizeText(context) : '';

        const phraseLink = INTERNAL_LINKS.find((link: any) => {
            if (!link || !link.text || typeof link.text !== 'string') return false;

            if (link.isPhrase) {
                const linkNormalized = normalizeText(link.text);

                if (normalizedContext) {
                    const isContained = normalizedContext.includes(linkNormalized);
                    return isContained;
                }

                return linkNormalized.includes(normalizedText);
            }
            return false;
        });

        if (phraseLink) {
            return { path: phraseLink.path, params: phraseLink.params };
        }

        const wordLink = INTERNAL_LINKS.find((link: any) => {
            if (!link || !link.text || typeof link.text !== 'string') return false;
            return !link.isPhrase && normalizeText(link.text) === normalizedText;
        });

        if (wordLink) {
            return { path: wordLink.path, params: wordLink.params };
        }

        return null;
    };

    const handleInfoSymbol = (context: string) => {
        console.log('🔍 [HtmlReader] Buscando info para contexto:', context);

        const infoText = findInfoTextForContext(context);

        if (infoText) {
            console.log('✅ [HtmlReader] Texto de info encontrado');
            setPopupText(infoText);
            setPopupVisible(true);
        } else {
            console.log('❌ [HtmlReader] No se encontró texto de info para el contexto');
            // Fallback: mostrar mensaje genérico
            setPopupText('Información adicional no disponible en este momento.');
            setPopupVisible(true);
        }
    };

    const processHtmlWithBullets = (htmlText: string) => {
        if (!htmlText) return '';

        let processedText = htmlText;

        const beforeReplace = processedText;

        processedText = processedText.replace(
            /<u>\(510\)\s*674<\/u>\s*1414/g,
            '<u>(510) 674-1414</u>'
        );
        processedText = processedText.replace(
            /<u>\(510\)\s*674<\/u>1414/g,
            '<u>(510) 674-1414</u>'
        );
        processedText = processedText.replace(/\(510\)\s*674\s*1414/g, '<u>(510) 674-1414</u>');
        processedText = processedText.replace(/\(510\)\s*674.*?1414/g, '<u>(510) 674-1414</u>');
        processedText = processedText.replace(
            /1[\s\-]?800[\s\-]?772[\s\-]?9100/g,
            '<u>1-800-772-9100</u>'
        );
        processedText = processedText.replace(
            /<u>1[\s\-]?800[\s\-]?772<\/u>[\s\-]?9100/g,
            '<u>1-800-772-9100</u>'
        );
        processedText = processedText.replace(
            /1[\s\-](\d{3})[\s\-](\d{3})[\s\-](\d{4})/g,
            '<u>1-$1-$2-$3</u>'
        );
        processedText = processedText.replace(/ⓘ/g, '<span class="info-symbol">ⓘ</span>');
        processedText = processedText.replace(/\n\n/g, '\n<br><br>\n'); // Convertir \n\n en \n<br>\n

        const beforeMarkersReplace = processedText;
        processedText = processedText.replace(/\s-([^-\n\s]{1,30})-\s/g, (match, content) => {
            return ` <u>${content}</u> `;
        });

        if (beforeMarkersReplace !== processedText) {
        }

        const lines = processedText.split('\n');

        const processedLines = lines
            .map((line, index) => {
                const trimmedLine = line.trim();
                if (!trimmedLine) return null;

                if (trimmedLine.startsWith('-')) {
                    const content = trimmedLine.substring(1).trim();
                    return `<li>${content}</li>`;
                } else if (
                    trimmedLine &&
                    !trimmedLine.includes('<li>') &&
                    !trimmedLine.includes('<p>') &&
                    !trimmedLine.includes('<br>')
                ) {
                    return `<p>${trimmedLine}</p>`;
                }
                return trimmedLine;
            })
            .filter((line) => line !== null);

        return processedLines.join('');
    };

    const renderHtmlAsText = (
        node: any,
        index: number,
        siblings: any,
        parent: any,
        defaultRenderer: any
    ) => {
        if (node.name === 'p') {
            return (
                <Text style={styles.paragraphText} key={index}>
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'b') {
            return (
                <Text style={[styles.paragraphText, { fontWeight: 'bold' }]} key={index}>
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'u') {
            let textContent = '';
            if (node.children && node.children.length > 0) {
                textContent = node.children
                    .map((child: any) => {
                        if (typeof child === 'string') return child;
                        if (child.data) return child.data;
                        return '';
                    })
                    .join('');
            }

            // 🚨 DETECTAR NÚMEROS PRIMERO
            if (/\d/.test(textContent)) {
                // Si parece incompleto, buscar el resto en el contexto
                let fullNumber = textContent;
                if (textContent.length < 12) {
                    // Número muy corto, buscar más

                    // Obtener todo el texto del párrafo
                    const extractAllText = (node: any): string => {
                        if (!node) return '';
                        if (typeof node === 'string') return node;
                        if (node.data) return node.data;
                        if (node.children && Array.isArray(node.children)) {
                            return node.children.map(extractAllText).join('');
                        }
                        return '';
                    };

                    let contextText = '';
                    if (parent) {
                        contextText = extractAllText(parent);
                    } else if (siblings) {
                        contextText = siblings.map(extractAllText).join(' ');
                    }

                    // Buscar números completos en contexto
                    if (
                        contextText.includes('510') &&
                        contextText.includes('674') &&
                        contextText.includes('1414')
                    ) {
                        fullNumber = '(510) 674-1414';
                    } else if (contextText.includes('1-800') || contextText.includes('1 800')) {
                        // Buscar patrón 1-800-XXX-XXXX
                        const match = contextText.match(/1[\s\-]?800[\s\-]?\d{3}[\s\-]?\d{4}/);
                        if (match) {
                            fullNumber = match[0].replace(/[\s]/g, '-').replace(/--+/g, '-');
                        }
                    }
                }

                return (
                    <Text
                        key={index}
                        style={[styles.paragraphText, styles.link]}
                        onPress={() => {
                            const cleanPhone = fullNumber.replace(/[^\d]/g, '');
                            const Linking = require('react-native').Linking;
                            Linking.openURL(`tel:${cleanPhone}`);
                        }}
                    >
                        {fullNumber}
                    </Text>
                );
            }

            // Obtener el contexto del párrafo padre para hacer matching con frases
            let contextText = '';

            // Función recursiva para extraer todo el texto de un nodo
            const extractAllText = (node: any): string => {
                if (!node) return '';

                if (typeof node === 'string') return node;
                if (node.data) return node.data;

                if (node.children && Array.isArray(node.children)) {
                    return node.children.map(extractAllText).join('');
                }

                return '';
            };

            // Buscar el contexto en el parent o sus hermanos
            if (parent) {
                contextText = extractAllText(parent);
            }

            // Si no hay contexto del parent, buscar en los hermanos (siblings)
            if (!contextText && siblings && Array.isArray(siblings)) {
                contextText = siblings.map(extractAllText).join(' ');
            }

            // Buscar la ruta correspondiente al texto con contexto
            const foundLink = findLinkForText(textContent, contextText);

            return (
                <Text
                    onPress={() => {
                        if (foundLink) {
                            try {
                                if (foundLink.params) {
                                    (navigation as any).navigate(foundLink.path, foundLink.params);
                                } else {
                                    (navigation as any).navigate(foundLink.path);
                                }
                            } catch (error) {
                                console.error('❌ Error en navegación:', error);
                            }
                        } else {
                        }
                    }}
                    style={[styles.paragraphText, styles.link]}
                    key={index}
                >
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'a') {
            const href = node.attribs.href;

            return (
                <Text
                    onPress={() => {
                        // Para enlaces <a> seguimos usando WebView (enlaces externos)
                        console.log("WebViewPage open ", href);
                        // (navigation as any).navigate('WebViewPage', {
                        //     url: href,
                        // });
                    }}
                    style={[styles.paragraphText, styles.link]}
                    key={index}
                >
                    {defaultRenderer(node.children, parent)}
                </Text>
            );
        }
        if (node.name === 'li') {
            return (
                <View key={index} style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{defaultRenderer(node.children, parent)}</Text>
                </View>
            );
        }
        if (node.name === 'ul') {
            return (
                <View key={index} style={styles.bulletContainer}>
                    {defaultRenderer(node.children, parent)}
                </View>
            );
        }
        if (node.name === 'br') {
            return <View key={index} style={{ height: 16 }} />;
        }
        // ✅ Manejar símbolos de información
        if (node.name === 'span' && node.attribs && node.attribs.class === 'info-symbol') {
            // Obtener el contexto del párrafo padre
            let contextText = '';

            // Función recursiva mejorada para extraer todo el texto de un nodo
            const extractAllText = (node: any): string => {
                if (!node) return '';

                // Si es un string directo
                if (typeof node === 'string') return node;

                // Si tiene propiedad data (nodos de texto)
                if (node.data && typeof node.data === 'string') return node.data;

                // Si tiene children, procesarlos recursivamente
                if (node.children && Array.isArray(node.children)) {
                    return node.children.map(extractAllText).join('');
                }

                // Si es un nodo con type='text'
                if (node.type === 'text' && node.data) return node.data;

                return '';
            };

            // 🔍 Buscar contexto en múltiples niveles
            console.log('🧪 [HtmlReader] Analizando nodo:', {
                parentName: parent?.name,
                siblingsLength: siblings?.length,
                nodeInfo: node,
            });

            // Intentar extraer contexto del parent
            if (parent) {
                contextText = extractAllText(parent);
                console.log('👨‍👩‍👧‍👦 [HtmlReader] Contexto desde parent:', contextText);
            }

            // Si no hay contexto, intentar con siblings
            if (!contextText && siblings && Array.isArray(siblings)) {
                contextText = siblings.map(extractAllText).join(' ');
                console.log('👫 [HtmlReader] Contexto desde siblings:', contextText);
            }

            // Si aún no hay contexto, usar un contexto más amplio
            if (!contextText) {
                // Intentar buscar en el nodo raíz de toda la estructura
                console.log('🌐 [HtmlReader] No se encontró contexto, buscando más amplio...');
                contextText = 'telesalud'; // Fallback temporal para debugging
            }

            console.log('✅ [HtmlReader] Contexto final para ⓘ:', `"${contextText}"`);

            return (
                <Text
                    key={index}
                    style={[styles.paragraphText, styles.infoSymbol]}
                    onPress={() => {
                        console.log(
                            '👆 [HtmlReader] Símbolo ⓘ presionado, contexto:',
                            `"${contextText}"`
                        );
                        handleInfoSymbol(contextText);
                    }}
                >
                    ⓘ
                </Text>
            );
        }
    };

    return (
        <>
            <HTMLView
                style={[styles.container, style]}
                value={processHtmlWithBullets(htmlText)}
                renderNode={renderHtmlAsText}
            />
            <InfoPopup
                visible={popupVisible}
                infoText={popupText}
                onClose={() => setPopupVisible(false)}
            />
        </>
    );
};

const styles = StyleSheet.create({
    container: {
        marginHorizontal: 0,
    },
    bulletItem: {
        flexDirection: 'row',
        paddingLeft: 0,
        marginBottom: 8,
        marginLeft: 0,
        alignItems: 'flex-start',
    },
    bulletContainer: {
        marginVertical: 12,
    },
    bullet: {
        marginTop: Platform.OS === 'android' ? 4 : 8,
        fontSize: Platform.OS === 'android' ? 30 : 35,
        color: '#333333',
        marginRight: 8,
        lineHeight: 24,
    },
    bulletText: {
        fontFamily: 'SFProText-Regular',
        flex: 1,
        fontSize: 16,
        color: '#333333',
        lineHeight: 24,
    },
    paragraphContainer: {
        marginBottom: 4,
    },
    paragraphText: {
        fontFamily: 'SFProText-Regular',
        fontWeight: '400',
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0,
        color: '#000000',
        flexWrap: 'wrap',
    },
    link: {
        fontFamily: 'SFProText-Regular',
        color: '#f18285',
        fontSize: 16,
        lineHeight: 24,
    },
    infoSymbol: {
        fontFamily: 'SFProText-Regular',
        fontWeight: 'bold',
        fontSize: 16,
        lineHeight: 24,
        letterSpacing: 0,
        color: '#f18285',
    },
});
