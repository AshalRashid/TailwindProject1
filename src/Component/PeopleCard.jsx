import image1 from "../assets/People/people1.jpeg";
import image2 from "../assets/People/people2.jpeg";
import image3 from "../assets/People/people3.jpeg";
import image4 from "../assets/People/people4.jpeg";
import amazon from "../assets/People/amazon.svg"
import Goggle from "../assets/People/Google.svg"
import Lenovo from "../assets/People/Lenovo.svg"
import Paypal from "../assets/People/paypal.svg"
import Shopify from "../assets/People/shopify.svg"
import Spotify from "../assets/People/Spotify.svg"
function PeopleCard() {
    const peopleArr = [
        {
            imagesrc: image1,
            title: "40+",
            description: "Projects"
        },
        {
            imagesrc: image2,
            title: "200+",
            description: "Clients"
        },
        {
            imagesrc: image3,
            title: "457k",
            description: "Members"
        },
        {
            imagesrc: image4,
            title: "150+",
            description: "Employees"
        }
    ];

    return (
        <>
            <div className="bg-gray-50 mt-40">
                <div className="text-center">
                    <p className="text-orange-600 text-base font-medium uppercase mb-2">Our Team</p>
                    <p className="mb-4 md:text-2xl text-xl font-medium dark:text-white">Creative Mind</p>
                    <p className="text-slate-400 dark:text-slate-300 max-w-xl mx-auto">
                        Launch your campaign and benefit from our expertise on designing
                        and managing conversion centered Tailwind CSS HTML page
                    </p>
                </div>
                <div className=" mt-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mx-15">
                    {peopleArr.map((people, index) => (
                        <div className="image text-center" key={index}>
                            <img src={people.imagesrc} alt={people.description}  className="h-59 W-35 shadow rounded"/>
                            <div className="text">
                                <p className="title mt-4 font-bold text-2xl">{people.title}</p>
                                <p className="des mt-3 text-slate-700">{people.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="w-20 h-15 flex flex-row gap-30 mx-32 mt-10">
                    <img src={amazon} alt="" />
                    <img src={Goggle} alt="" />
                    <img src={Lenovo} alt="" />
                    <img src={Paypal} alt="" />
                    <img src={Shopify} alt="" />
                    <img src={Spotify} alt="" />
                </div>
            </div>
        </>
    );
}

export default PeopleCard;
