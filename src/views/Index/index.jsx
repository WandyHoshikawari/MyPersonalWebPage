import LoadingScreen from "../../components/LoadingScreen/LoadingScreen"

function Index() {
    return (
        <main>
            <LoadingScreen />
            <h1>Welcome to My Personal Web Page</h1>
            <a href="/aboutme">About Me</a>
            <a href="/artwork">Artwork</a>
            <a href="/links">Links</a>
        </main>
    )
}

export default Index