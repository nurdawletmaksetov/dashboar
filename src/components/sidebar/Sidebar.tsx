import { NavLink } from "react-router-dom"
import Logo from "../../assets/Logo.svg"
import ActiveBorder from "../../assets/activeLink.svg"
import { Bolt, ChartColumn, CircleDollarSign, Cog, CreditCard, HandCoins, Home, Lightbulb, User } from "lucide-react"
type Props = {}

const Sidebar = ({ }: Props) => {
    const activeBorder = ({ isActive }: { isActive: boolean }) => ({
        display: isActive ? "hidden" : "block",
    })
    const navLink = "flex padding-2 items-center justify-start gap-[38px] h-[60px] w-full text-[18px] "

    return (
        <>
            <div className="flex flex-col w-[250px] font-inter border-r border-[#E6EFF5]">
                <div className="py-8.5 px-10">
                    <img src={Logo} />
                </div>
                <div className="flex flex-col pr-10">
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <Home />
                            Dashboard
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/transactions"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <CircleDollarSign />
                            Transactions
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/accounts"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <User />
                            Accounts
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/investments"}
                    >
                        {/* <img src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <ChartColumn />
                            Investments
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/creditcards"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <CreditCard />
                            Credit Cards
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/loans"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <HandCoins />
                            Loans
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/services"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <Bolt />
                            Services
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/services"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <Lightbulb />
                            My Privileges
                        </p>
                    </NavLink>
                    <NavLink
                        style={({ isActive }) => ({
                            color: isActive ? "#2D60FF" : "#B1B1B1",
                            paddingLeft: isActive ? "40px" : "44px",
                            borderLeft: isActive ? "4px solid #2D60FF" : "none",
                        })}
                        className={`${navLink}`} to={"/settings"}
                    >
                        {/* <img className={`${activeBorder}`} src={ActiveBorder} /> */}
                        <p className={`flex gap-6.5`}>
                            <Cog />
                            Settings
                        </p>
                    </NavLink>
                </div>
            </div>
        </>
    )
}

export default Sidebar