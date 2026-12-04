function SocialMediaCard({ link }){
    return(
        <section>
            <a href={link.url}>
                
                <h3>{link.name}</h3>
                <p>{link.desc}</p>
            </a>
        </section>
    )
}

export default SocialMediaCard