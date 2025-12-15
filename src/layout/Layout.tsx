import { Outlet } from "react-router-dom"
import Header from "../components/header/Header"
import Sidebar from "../components/sidebar/Sidebar"

type Props = {}

const Layout = ({ }: Props) => {
    return (
        <>
            <div className="flex w-full">
                <Sidebar />
                <div className="flex flex-col w-full">
                    <Header />
                    <Outlet />
                </div>
            </div>
        </>
    )
}

export default Layout