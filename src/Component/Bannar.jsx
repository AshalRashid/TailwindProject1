import image from "../assets/Projects/Bannar.png";

function Bannar() {
    return (
        <div
            style={{
                backgroundImage: `url(${image})`,
                backgroundAttachment: "fixed",
                backgroundSize: "cover",
                backgroundRepeat: "no-repeat",
                backgroundPosition: "top",
                height: "50vh",
                color: "white",
                position: "relative",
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
            ></div>

            <div className="text-center flex flex-col justify-center items-center h-full relative z-10 px-4">
                <h2 className="text-white font-extrabold text-2xl font-serif drop-shadow-lg">
                    Ready to start your next web project now?
                </h2>
                <p className=" mt-4 text-lg text-slate-400 dark:text-slate-300 drop-shadow-sm max-w-xl">
                    Launch your campaign and benefit from our expertise on designing and managing
                     conversion-centered Tailwind CSS HTML pages.
                </p>
                <button className="mt-6 px-6 py-3 bg-amber-600 text-white font-semibold rounded shadow hover:bg-amber-700 transition">
                    Get Started
                </button>
            </div>
        </div>
    );
}

export default Bannar;
