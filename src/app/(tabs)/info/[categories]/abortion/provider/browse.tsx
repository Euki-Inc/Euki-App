import WebView from '@/src/components/screens/WebView';

const BrowseProvider = ({ url }: { url: string }) => {
return (

    <WebView url={url} />
)
}

export default BrowseProvider;