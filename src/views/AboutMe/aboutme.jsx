import LoadingScreen from "../../components/LoadingScreen/LoadingScreen"
import SideBar from "../../components/SideBar/SideBar"
import Footer from "../../components/Footer"
import CrocoWand from "../../assets/CrocoWand V2.png"
import "./aboutme.css"

function AboutMe() {
    return(
        <>
            <article className="app-container">
                <LoadingScreen />
                <SideBar />
                    <main className="aboutme-article">
                        <section className="aboutme-container">
                            <h1>About Me! :3</h1>
                            <hr/>
                            <span>
                                <img src={CrocoWand}/>
                                <h2>Hey There! My name is Wandy! A Colombian Multifaceted Furry</h2>
                            </span>
                            <p>My Hobbies are Programming, Art, Singing, Dancing, Videogames, Vocal Syths and a few thing more...
                                <br/>
                                <br/>
                            Im in process to be a Great Programmer, Artist and Singer (and im doing my best on it to make real my dreams)
                                <br/>
                                <br/>
                            </p>
                            <hr/>
                        </section>
                    </main>
                </article>
            <Footer />
        </>
    )
}

export default AboutMe