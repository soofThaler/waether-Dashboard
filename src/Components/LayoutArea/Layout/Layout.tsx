import { Header } from "../Header/Header";
import { Menu } from "../Menu/Menu";
import { Routing } from "../Routing/Routing";
import "./Layout.css";

export function Layout() {
    return (
        <div className="Layout">
            <header className="top-bar">
                <Header /> 
                <Menu />   
            </header>

            <main>
                <Routing />
            </main>

            <footer>
                <p> All rights reserved to Soof©</p>
            </footer>
        </div>
    );
}
