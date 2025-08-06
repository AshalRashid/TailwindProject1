import image1 from "../assets/Blog/image1.jpg"
import image2 from "../assets/Blog/image2.jpg"
import image3 from "../assets/Blog/image3.jpg"
function Blog() {

    const blogarr = [
        {
            imagesrc: image1,
            title: "Building Your Corporate Identity from Upwind",
            description: "The phrasal sequence of the is now so that many campaign and benefit"
        },
        {
            imagesrc: image2,
            title: "The Right Hand of Business IT World Bussiness",
            description: "The phrasal sequence of the is now so that many campaign and benefit."
        },
        {
            imagesrc: image3,
            title: "Building Your Corporate Identity from Upwind",
            description: "The phrasal sequence of the is now so that many campaign and benefi"
        }
    ]

    return (
        <>
            <div className=" mt-30">
                <div className="text-center">
                    <p className="text-orange-600 text-base font-medium uppercase mb-2">Blog</p>
                    <p className="mb-4 md:text-2xl text-xl font-medium dark:text-white">Latest News</p>
                    <p className="text-slate-400 dark:text-slate-300 max-w-xl mx-auto">
                        Launch your campaign and benefit from our expertise on designing and managing conversion centered Tailwind CSS html page.
                    </p>
                </div>
                <div className="blog grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 mx-18 lg:grid-cols-3">
                    {blogarr.map((blog, index) => (
                        <div key={index} className="p-4">
                            <div className="img">
                                <img src={blog.imagesrc} alt="" className="rounded"/>
                            </div>
                            <div className="text mt-8">
                                <p className="title font-bold text-left text-xl">{blog.title}</p>
                                <p className="des mt-4 text-slate-400 dark:text-slate-300">{blog.description}</p>
                                <p className="btn mt-6">Read more</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </>
    )
}

export default Blog