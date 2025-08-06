import Image from "../assets/Images/Slide.jpg"
function Slide() {
    return (
        <>
            <div className="Slide flex flex-row mt-10 bg-gray-50 dark:bg-slate-800 sm:text-sm md:text-sm">
                <div className="img mx-29 mt-8 mb-8">
                    <img src={Image} alt="" className=" max-w-110 h-auto rounded-2xl " />
                </div>
                <div className="text mt-29 mx-20">
                    <p className="text-orange-600 text-base font-medium uppercase mb-2">WHO WE ARE</p>
                    <h2 className="mb-4 md:text-2xl text-xl font-medium dark:text-white">Our Company Story</h2>
                    <p className="text-slate-400 dark:text-slate-300 max-w-2xl mx-auto">Start working with Upwind that can provide everything you need to generate awareness, 
                       drive traffic, connect. Dummy text is text that is used in the publishing industry or by web designers 
                       to occupy the space which will later be filled with 'real' content. This is required when, for example, 
                       the final text is not yet available. Dummy texts have been in use by typesetters since the 16th century.</p>
                    <a
                        href="#"
                        className="bg-orange-600 mt-10 hover:bg-orange-700 border border-orange-600 hover:border-orange-700 text-white rounded-md px-6 py-2   text-xl inline-block"
                    >
                        View Portfolio
                    </a>

                </div>
            </div>
        </>
    )
}

export default Slide