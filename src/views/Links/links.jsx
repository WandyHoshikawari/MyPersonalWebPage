import LoadingScreen from "../../components/LoadingScreen/LoadingScreen"
import SideBar from "../../components/SideBar/SideBar"
import SocialMediaCard from "../../components/SocialMediaCard/SocialMediaCard"
import PageTitle from "../../components/PageTitle/PageTitle"
import Footer from "../../components/Footer"
import "./links.css"

let links = [
    { name:"TikTok", url:"https://www.tiktok.com/@wander_videos", desc:"Principal Account", img:"/public/TiktokLogo.webp"},
    { name:"Instagram", url:"https://www.instagram.com/wandythewand/", desc:"Art Account", img:"/public/TiktokLogo.webp" },
    { name:"X", url:"https://x.com/WandytheWand",desc:"Twitter Account", img:"/public/TiktokLogo.webp" },
    { name:"Github", url:"https://github.com/WandyHoshikawari", desc:"Programing Portafolio", img:"/public/TiktokLogo.webp" },
    { name:"Facebook", url:"https://www.facebook.com/wandythewand/", desc:"Facebook Account", img:"/public/TiktokLogo.webp"},
    { name:"Telegram Channels", url:"https://t.me/WandyWand", desc:"Telegram Channel", img:"/public/TiktokLogo.webp" }
]

function Links(){
    return(
        <>
            <article className="app-container">
                <LoadingScreen />
                <SideBar />
                <main className="links-article">
                    <PageTitle title={"Links"} />
                    <div className="links-container">
                        {links.map((link, index) =>
                            <SocialMediaCard key={index} link={link} />
                        )}
                    </div>
                </main>
            </article>
            <Footer /> 
        </>
    )
}

export default Links