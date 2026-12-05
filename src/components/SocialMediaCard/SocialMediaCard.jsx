import "./SocialMediaCard.css";

function SocialMediaCard({ link }){
    return(
        <a href={link.url}>
            <section className="link-card">
                <img src={link.img} />
                <hr/>
                <h3 className="link-name">{link.name}</h3>
                <p className="link-description">{link.desc}</p>
            </section>
        </a>

    )
}

export default SocialMediaCard