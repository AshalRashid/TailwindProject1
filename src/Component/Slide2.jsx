import image1 from "../assets/Images/Slide2Image1.svg"
import image2 from "../assets/Images/Slide2Image2.svg"
import image3 from '../assets/Images/Slide2Image3.svg'
function Slide2() {
    return (
        <>
            <div className="text-center mt-5">
                <p className="text-orange-600 text-base font-medium uppercase mb-2 ">Work Process</p>
                <h2 className="font-bold mt-2 text-2xl">Digital System For Our Business</h2>
                <p className="text-slate-400 text-base font-medium mt-2 dark:text-slate-300">Launch your campaign and benefit from our expertise on designing and
                    <br /> managing conversion centered Tailwind CSS html page.</p>
                <div className="">
                    <div className="1 grid grid-cols-1 lg:grid-cols-2 justify-center">
                        <div className="img ">
                            <img src={image1} alt="" className="w-80 h-72 ml-80"/>
                        </div>
                        <div className="text mt-20 text-left mr-23">
                            <span className="mb-2 text-lg dark:text-white font-medium">Strategy</span> <br />
                            <p className="text-slate-400 text-base font-medium">  
                                The generated injected humour, or non-characteristic words etc. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis,</p>
                        </div>
                    </div>
                    {/* /////////// */}
                    <div className="1 grid grid-cols-1 lg:grid-cols-2 justify-center">
                        <div className="text mt-20 text-right ml-43">
                            <span className="mb-2 text-lg dark:text-white font-medium ">Developmet</span> <br />
                            <p className="text-slate-400 text-base font-medium">  
                                The generated injected humour, or non-characteristic words etc. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis,</p>
                        </div>
                        <div className="img ">
                            <img src={image2} alt="" className="w-80 h-72 mr-70"/>
                        </div>
                    </div>
                </div>
                {/* ////////////////////// */}
                <div className="1 grid grid-cols-1 lg:grid-cols-2 justify-center">
                        <div className="img ">
                            <img src={image3} alt="" className="w-80 h-72 ml-80"/>
                        </div>
                        <div className="text mt-20 text-left mr-23">
                            <span className="mb-2 text-lg dark:text-white font-medium">Launch</span> <br />
                            <p className="text-slate-400 text-base font-medium">  
                                The generated injected humour, or non-characteristic words etc. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec quam felis,</p>
                        </div>
                    </div>
            </div>
        </>
    )
}

export default Slide2