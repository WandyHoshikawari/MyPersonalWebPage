import LoadingScreen from "../../components/LoadingScreen/LoadingScreen"
import PageTitle from "../../components/PageTitle/PageTitle"
import SideBar from "../../components/SideBar/SideBar"
import Footer from "../../components/Footer"
import "./artwork.css"

function ArtWork(){
    return(
        <>
            <article className="app-container">
                <LoadingScreen />
                <SideBar />
                    <main className="artwork-article">
                        <PageTitle title={"My Artwork"}/>
                        <p>Under construction</p>
                    </main>
                </article>
            <Footer />
        </>
    )
}

export default ArtWork