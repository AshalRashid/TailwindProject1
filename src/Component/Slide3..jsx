import Image1 from "../assets/Projects/image1.jpg";
import Image2 from "../assets/Projects/image2.jpg";
import Image3 from "../assets/Projects/image3.jpg";
import Image4 from "../assets/Projects/image4.jpg";
import Image5 from "../assets/Projects/image5.jpg";
import Image6 from "../assets/Projects/image6.jpg";
import Image7 from "../assets/Projects/image7.jpg";
import Image8 from "../assets/Projects/image8.jpg";

function Slide3() {
    const images = [
        Image1,
        Image2,
        Image3,
        Image4,
        Image5,
        Image6,
        Image7,
        Image8
    ];

    return (
        <div className="bg-gray-200 dark:bg-slate-800 mt-10">
            <div className="text-center pt-7">
                <p className="text-orange-600 text-base font-medium uppercase mb-2">Portfolio</p>
                <h2 className="font-bold mt-2 text-2xl">Our Works & Projects</h2>
                <p className="text-slate-400 text-base font-medium mt-2 dark:text-slate-300">
                    Launch your campaign and benefit from our expertise on designing and managing
                    <br /> conversion centered Tailwind CSS HTML pages.
                </p>
            </div>

            <div className="px-4 py-12 md:px-20">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {images.map((imgSrc, index) => (
                        <img
                            key={index}
                            src={imgSrc}
                            alt={`Project ${index + 1}`}
                            className="w-full h-auto rounded shadow"
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Slide3;
