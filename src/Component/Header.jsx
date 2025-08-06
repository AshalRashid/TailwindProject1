import image from "../assets/Images/img-bg.jpg";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faRobot } from "@fortawesome/free-solid-svg-icons";

function Header() {
    return (
        <div
            style={{
                backgroundImage: `url(${image})`,
                backgroundAttachment: "fixed",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                height: "100vh",
                color: "white",
            }}
        >
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                    zIndex: 1,
                }}
            >
                <div className="header bg-transparent flex flex-col md:flex-row items-start md:items-center justify-between gap-4 px-5 md:ml-20 mt-1">
                    <p className="text-xl md:text-2xl font-bold flex flex-wrap items-center gap-2 mt-5">
                        <i className="fa-solid fa-robot mr-2 font-bold ml-2 md:ml-16"></i> TechHub

                        <div className="hidden md:flex flex-wrap gap-2 ml-10 md:gap-1 sm:gap-1 sm:text-xs md:text-xs">
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm sm:text-xs  md:text-xs">
                                <a href="#" className="text-[15px]">Home</a>
                            </button>
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm ">
                                <a href="#" className="text-gray-300 font-serif">About us</a>
                            </button>
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm ">
                                <a href="#" className="text-gray-300 font-serif">Portfolio</a>
                            </button>
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm ">
                                <a href="#" className="text-gray-300 font-serif">Review</a>
                            </button>
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm ">
                                <a href="#" className="text-gray-300 font-serif">Pricing</a>
                            </button>
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm ">
                                <a href="#" className="text-gray-300 font-serif">Contact us</a>
                            </button>
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm ">
                                <a href="#" className="text-gray-300 font-serif">Contact us</a>
                            </button>
                            <button className="bg-transparent px-2 py-1 rounded-2xl text-sm ">
                                <a href="#" className="text-gray-300 font-serif">Contact us</a>
                            </button>
                        </div>
                    </p>

                    <div className="flex items-center gap-3 text-2xl md:text-3xl mt-0 md:mt-4 md:mr-10">
                        <i className="fa-brands fa-github w-20"></i>
                        <i className="fa-brands fa-twitter"></i>
                        <i className="fa-brands fa-instagram"></i>
                    </div>
                </div>

                <div className="grid grid-cols-1 mt-52 ml-38 w-fit sm:text-sm md:text-sm sm:mt-22 md:mt-32">
                    <h4 className="text-white lg:text-5xl text-4xl lg:leading-normal leading-normal font-medium mb-7">
                        Providing Brilliant Ideas <br />
                        For Your Business
                    </h4>
                    <p className="text-white opacity-50 mb-0 max-w-2xl text-lg">
                        Launch your campaign and benefit from our expertise on designing and <br />
                        managing conversion centered Tailwind CSS html page.
                    </p>
                    <div className="mt-4 pr-4 w-fit">
                        <a
                            href="#"
                            className="bg-orange-600 hover:bg-orange-700 border border-orange-600 hover:border-orange-700 text-white rounded-md px-5 py-2 text-sm inline-block"
                        >
                            Get Started
                        </a>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Header;
