function Cards() {
    const cards = [ // lowercase to avoid confusion with component name
        {
            title: "Basic",
            price: "$10",
            description: "Basic features for up to 10 users"
        },
        {
            title: "Business",
            price: "$99",
            description: "Basic features for up to 30 users"
        },
        {
            title: "Professional",
            price: "$299",
            description: "Basic features for up to 100 users"
        }
    ];

    return (
        <>
            <div className="text-center mt-20">
                <p className="text-orange-600 text-base font-medium uppercase mb-2">Pricing</p>
                <p className="mb-4 md:text-2xl text-xl font-medium dark:text-white">Comfortable Rates</p>
                <p className="text-slate-400 dark:text-slate-300 max-w-xl mx-auto">
                    Launch your campaign and benefit from our expertise on designing and managing conversion-centered Tailwind CSS HTML pages.
                </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 px-6">
                {cards.map((card, index) => (
                    <div key={index} className="bg-amber-50 rounded-lg shadow-md p-8 text-left">
                        <p className="text-xl font-bold text-black py-3">{card.title}  </p>
                        <p className="text-3xl font-extrabold text-black my-2 py-3">{card.price} <span className="text-base font-normal text-slate-600">/month</span> </p>
                        <p className="text-slate-700 mb-4 py-3">{card.description}</p>
                        <button className="btn bg-orange-600 hover:bg-orange-700 py-3 border-orange-600 hover:border-orange-700 text-white rounded-md w-full">
                            Get Started
                        </button>
                    </div>
                ))}
            </div>
        </>
    );
}

export default Cards;
