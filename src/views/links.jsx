import LoadingScreen from "../components/LoadingScreen"
import SideBar from "../components/SideBar"
import SocialMediaCard from "../components/SocialMediaCard"
import Footer from "../components/Footer"

let links = [
    { name:"TikTok", url:"https://www.tiktok.com/@wander_videos", desc:"Principal Account" },
    { name:"Github", url:"https://github.com/WandyHoshikawari", desc:"Programing Portafolio" },
    { name:"Instagram", url:"https://www.instagram.com/wandythewand/", desc:"Art Account" },
    
]

function Links(){
    return(
        <>
            <LoadingScreen />
            <SideBar />
            <article>
                <h1>Links</h1>
                {links.map((link, index) => (
                    <SocialMediaCard key={index} link={link} />
                ))}
            </article>
            <Footer />  
        </>
    )
}

export default Links