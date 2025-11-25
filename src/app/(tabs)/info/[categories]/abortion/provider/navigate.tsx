import WebView from '@/src/components/screens/WebView';

const NavigateMap = ({ url }: { url: string }) => {
return (
    <WebView url={url} />
)
}

export default NavigateMap;