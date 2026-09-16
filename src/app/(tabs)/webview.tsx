import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
    ActivityIndicator,
    Linking,
    Platform,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';
import { WebView } from 'react-native-webview';




const WebViewPage = () => {
  const [loading, setLoading] = useState(true);
  const [timeoutId, setTimeoutId] = useState<NodeJS.Timeout | null>(null);
  const [hasError, setHasError] = useState(false);
  const [isForbiddenError, setIsForbiddenError] = useState(false);
  const [webViewKey, setWebViewKey] = useState(0);

  const { url, query } = useLocalSearchParams();
  const urlStr = Array.isArray(url) ? url[0] : (url ?? '');
  const queryStr = Array.isArray(query) ? query[0] : (query ?? '');
  const httpsUrl = urlStr.startsWith('http://') ? urlStr.replace('http://', 'https://') : urlStr;
  const queryAddress = queryStr.replace(/[\s,]/g, '%');
  const webviewUrl = queryStr ? urlStr + '&query=' + queryAddress : httpsUrl;


  const isPdfUrl = false;
  //TODO: comeback to pdf logic

  // Convertir URL de PDF para usar Google Docs Viewer en Android
  const getURL = () => {
    if (Platform.OS === 'android' && isPdfUrl) {
      // Usar Google Docs Viewer para mostrar PDFs inline en Android
      const googleDocsUrl = `https://docs.google.com/viewer?url=${encodeURIComponent(httpsUrl)}&embedded=true`;
      return googleDocsUrl;
    }

    console.log('webviewUrl', webviewUrl);
    return webviewUrl;
  };

  const handleGoBack = () => {
    // Limpiar timeout si existe
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    router.back();
  };

  // Función para manejar timeout de carga
  const startLoadingTimeout = () => {
    // Limpiar timeout anterior si existe
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    
    // Establecer timeout de 30 segundos
    const newTimeoutId = setTimeout(() => {
      setLoading(false);
      setHasError(true);
    }, 30000);
    
    setTimeoutId(newTimeoutId);
  };

  // Función para reintentar carga
  const retryLoad = () => {
    setHasError(false);
    setIsForbiddenError(false);
    setLoading(true);
    setWebViewKey(prev => prev + 1);
  };



  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={handleGoBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'} Back</Text>
        </TouchableOpacity>
        <Text style={styles.headerText}>
          Safe navigation, No data will be saved.
        </Text>
      </View>

      <View style={{ flex: 1 }}>
        {loading && !hasError && (
          <ActivityIndicator
            color="blue"
            size="large"
            style={styles.loadingIndicator}
          />
        )}
        
        {hasError && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>
              {isForbiddenError ? 'Acceso denegado' : 'No se pudo cargar la página'}
            </Text>
            <Text style={styles.errorSubtext}>
              {isForbiddenError ? (
                `Este sitio web (${httpsUrl}) ha bloqueado el acceso desde la aplicación.\n\n` +
                'Esto es común en sitios que:\n' +
                '• Detectan aplicaciones móviles\n' +
                '• Tienen protección anti-bot\n' +
                '• Restringen el acceso por seguridad\n\n' +
                'La mejor opción es abrirlo en tu navegador web.'
              ) : (
                'Este sitio web no permite ser abierto desde la aplicación.\n\n' +
                'Esto puede deberse a:\n' +
                '• Restricciones de seguridad del sitio\n' +
                '• El sitio detecta que es una aplicación móvil\n' +
                '• Políticas anti-bot del sitio web\n\n' +
                'Te recomendamos abrirlo en tu navegador web.'
              )}
            </Text>
            <TouchableOpacity style={styles.retryButton} onPress={retryLoad}>
              <Text style={styles.retryButtonText}>Reintentar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.openExternalButton} onPress={() => {
              Linking.openURL(webviewUrl);
            }}>
              <Text style={styles.openExternalButtonText}>Abrir en navegador</Text>
            </TouchableOpacity>
          </View>
        )}
        
        <WebView
          incognito={true}
          key={webViewKey}
          source={{ uri: getURL() }}
          onLoadStart={() => {
            setLoading(true);
            startLoadingTimeout();
          }}
          onLoadEnd={() => {
            setLoading(false);
            // Limpiar timeout si la carga fue exitosa
            if (timeoutId) {
              clearTimeout(timeoutId);
              setTimeoutId(null);
            }
          }}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            setLoading(false);
            setHasError(true);
          }}
          onHttpError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            
            // Fallback automático para errores 403 (Forbidden)
            if (nativeEvent.statusCode === 403) {
              setLoading(false);
              setHasError(true);
              setIsForbiddenError(true);
            }
          }}
          onShouldStartLoadWithRequest={(request) => {
            return true;
          }}
          onNavigationStateChange={(navState) => {
            // Sin logging
          }}
          style={{ flex: 1, opacity: loading ? 0 : 1}}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          startInLoadingState={false}
          scalesPageToFit={true}
          userAgent="Mozilla/5.0 (Linux; Android 13; SM-G991B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
          mixedContentMode="compatibility"
          allowsBackForwardNavigationGestures={false}
          headers={{
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,image/apng,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9,es;q=0.8',
            'Accept-Encoding': 'gzip, deflate, br',
            'DNT': '1',
            'Connection': 'keep-alive',
            'Upgrade-Insecure-Requests': '1',
            'Sec-Fetch-Dest': 'document',
            'Sec-Fetch-Mode': 'navigate',
            'Sec-Fetch-Site': 'none',
            'Sec-Fetch-User': '?1',
            'Cache-Control': 'max-age=0',
          }}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 60,
    marginBottom: 60,
  },
  header: {
    height: 60,
    backgroundColor: 'black',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    // paddingTop: Platform.OS === 'android' ? 0 : 20,
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 18,
    color: '#007AFF',
  },
  headerText: {
    fontSize: 14,
    color: 'white',
    flex: 1,
    textAlign: 'center',
    paddingRight: 40,
  },
  loadingIndicator: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -20,
    zIndex: 2,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    backgroundColor: '#f8f9fa',
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
    marginBottom: 30,
  },
  retryButton: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  retryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  openExternalButton: {
    backgroundColor: '#34C759',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  openExternalButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },

});

export default WebViewPage;
