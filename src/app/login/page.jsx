/** Preserve old bookmarks on hosts that serve only files, including without JavaScript. */
export default function LoginPage() {
    return (
        <>
            <meta httpEquiv="refresh" content="0;url=/dashboard/" />
            <a href="/dashboard/">Abrir o painel da empresa</a>
        </>
    );
}
