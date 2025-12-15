import { BellDot, Bolt, Search } from "lucide-react"
import UserIcon from "../../assets/Mask Group.svg"

type Props = {}

const Header = ({ }: Props) => {
    return (
        <>
            <div className="py-5 font-inter px-10 flex justify-between items-center border-b border-[#E6EFF5] w-full">
                <h1 className="text-[28px] text-primary-2 font-semibold">
                    Overview
                </h1>
                <div className="flex gap-[30px]">
                    <div className="flex gap-[15px] items-center py-[15px] px-[25px] bg-[#F5F7FA] rounded-[40px] text-[#adadad]">
                        <Search size={20} />
                        <input type="text" className="border-none outline-none" placeholder="Search for something" />
                    </div>
                    <div className="bg-[#F5F7FA] rounded-full flex items-center justify-center py-[12px] px-[17px]">
                        <Bolt size={25} className="text-[#5e606a]" />
                    </div>
                    <div className="bg-[#F5F7FA] rounded-full flex items-center justify-center py-[12px] px-[17px]">
                        <BellDot className="text-secondary" size={25} />
                    </div>
                    <img src={UserIcon} className="w-[60px] h-[60px]" />
                </div>
            </div>
        </>
    )
}

export default Header