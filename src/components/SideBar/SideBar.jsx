import "./SideBar.css"

function SideBar() {
    return (
        <aside className="side-bar">
            <a href="/">Home</a>
            <hr/>
            <nav className="app-nav">
                <ul>
                    <li><a href="/aboutme">About Me</a></li>
                    <li><a href="/artwork">ArtWork</a></li>
                    <li><a href="/links">Links</a></li>
                </ul>
            </nav>
        </aside>
    )
}

export default SideBar