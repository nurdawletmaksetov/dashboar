import ChipCard from "../../assets/card-chip.svg"
import MasterCard from "../../assets/masterCard.svg"
import BlackChipCard from "../../assets/blackChip.svg"
import BlackMasterCard from "../../assets/blackMasterCard.svg"
import { CreditCard } from "lucide-react"

type Props = {}

const Dashboard = ({ }: Props) => {
    return (
        <div className="bg-[#F5F7FA] h-screen py-6 px-10 font-lato">
            <div className="flex gap-[30px]">
                <div className="flex flex-col gap-5">
                    <div className="flex justify-between items-center">
                        <h1 className="text-[22px] font-semibold text-primary-2">My Cards</h1>
                        <button className="text-[17px] font-semibold text-primary-2">See All</button>
                    </div>
                    <div className="flex gap-7.5">
                        <div className="w-87.5 h-58.75 bg-gradient-to-r from-[#4C49ED] to-[#0A06F4] rounded-[25px] text-white flex flex-col justify-between">
                            <div className="flex justify-between  px-6 pt-6 items-center">
                                <div className="flex flex-col gap-0">
                                    <p className="text-[12px] font-normal">Balance</p>
                                    <p className="text-[20px] font-semibold">$5,756</p>
                                </div>
                                <img src={ChipCard} />
                            </div>
                            <div className="flex px-6 justify-between items-center">
                                <div>
                                    <p className="text-[12px] font-normal text-[#FFFFFFB2]">
                                        CARD HOLDER
                                    </p>
                                    <p className="text-[15px] font-semibold">
                                        Eddy Cusuma
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[12px] font-normal text-[#FFFFFFB2]">
                                        VALID THRU
                                    </p>
                                    <p className="text-[15px] font-semibold">
                                        12/22
                                    </p>
                                </div>
                            </div>
                            <div className="px-6 pb-6 flex justify-between pt-5 bg-linear-to-r from-[#FFFFFF33] to-[#FFFFFF1A] items-center">
                                <p className="text-[22px] font-semibold">
                                    3778 **** **** 1234
                                </p>
                                <img src={MasterCard} />
                            </div>
                        </div>
                        <div className="w-87.5 h-58.75 bg-[#FFFFFF] rounded-[25px] text-primary-2 border border-[#DFEAF2] flex flex-col justify-between">
                            <div className="flex justify-between  px-6 pt-6 items-center">
                                <div className="flex flex-col gap-0">
                                    <p className="text-[12px] font-normal">Balance</p>
                                    <p className="text-[20px] font-semibold">$5,756</p>
                                </div>
                                <img src={BlackChipCard} />
                            </div>
                            <div className="flex px-6 justify-between items-center">
                                <div>
                                    <p className="text-[12px] font-normal text-[#718EBF]">
                                        CARD HOLDER
                                    </p>
                                    <p className="text-[15px] font-semibold">
                                        Eddy Cusuma
                                    </p>
                                </div>
                                <div>
                                    <p className="text-[12px] font-normal text-[#718EBF]">
                                        VALID THRU
                                    </p>
                                    <p className="text-[15px] font-semibold">
                                        12/22
                                    </p>
                                </div>
                            </div>
                            <div className="px-6 pb-6 flex border-t border-[#DFEAF2] justify-between pt-5 items-center">
                                <p className="text-[22px] font-semibold">
                                    3778 **** **** 1234
                                </p>
                                <img src={BlackMasterCard} />
                            </div>
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-5">
                    <div>
                        <h1 className="text-primary-2 font-semibold text-[22px]">
                            Recent Transaction
                        </h1>
                    </div>
                    <div className="w-[350px] h-[235px] flex flex-col gap-[10px]">
                        <div className="flex justify-between">
                            <div className="flex gap-[17px]">
                                <div className="flex items-center justify-center rounded-full h-[55px] w-[55px] bg-">
                                    <CreditCard />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard