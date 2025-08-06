import React from 'react';
import {
    Flame, Cpu, TrendingUp, Activity, ShieldCheck, Settings
} from 'lucide-react';
function Boxes() {
    const arrs = [
        {
            icon: <TrendingUp className="text-orange-500 w-6 h-6" />,
            title: 'Grow Your Business',
            description: 'The phrasal sequence of the is now so that many campaign and benefit',
        },
        {
            icon: <Cpu className="text-orange-500 w-6 h-6" />,
            title: 'Drive More Sales',
            description: 'The phrasal sequence of the is now so that many campaign and benefit',
        },
        {
            icon: <Flame className="text-orange-500 w-6 h-6" />,
            title: 'Handled By Expert',
            description: 'The phrasal sequence of the is now so that many campaign and benefit',
        },
        {
            icon: <Activity className="text-orange-500 w-6 h-6" />,
            title: 'Discussion For Ideat',
            description: 'The phrasal sequence of the is now so that many campaign and benefit',
        },
        {
            icon: <ShieldCheck className="text-orange-500 w-6 h-6" />,
            title: 'Increase Conversion',
            description: 'The phrasal sequence of the is now so that many campaign and benefit',
        },
        {
            icon: <Settings className="text-orange-500 w-6 h-6" />,
            title: 'Sales Growth Idea',
            description: 'The phrasal sequence of the is now so that many campaign and benefit',
        },

    ];

    const arr2 = []
    return (
        <>
            <div className="grid grid-cols-1 lg:grid-cols-2 md:grid-cols-2 pb-8 items-center mx-25 mt-18 ">
                <div className="">
                    <h6 className="text-orange-600 text-base font-medium uppercase mb-2h ">
                        What We Do ?
                    </h6>
                    <h3 className="mb-4 md:text-2xl text-xl font-semibold dark:text-white md:mb-0">
                        Perfect Solution For Your
                        <br />
                        Business
                    </h3>
                </div>
                <div className="">
                    <p className="text-slate-400 dark:text-slate-300 max-w-xl">
                        Launch your campaign and benefit from our expertise on designing and managing conversion centered Tailwind CSS html page.
                    </p>
                </div>
            </div>
            <div className="px-4 py-12 md:px-20 bg-white text-black mx-5">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 ">
                    {arrs.map((arr, index) => (
                        <div
                            key={index}
                            className='rounded-xl p-6 shadow-md bg-white text-left'
                        >
                            <div className="bg-orange-50 w-18 h-19 flex items-center justify-center rounded-xl">
                                {arr.icon}
                            </div>
                            <h4 className='text-lg font-semibold mb-2 mt-4'>{arr.title}</h4>
                            <p className="text-gray-500 text-sm">{arr.description}</p>
                            <a href="#" className="text-sm mt-4 text-orange-500  inline-block font-medium hover:underline">
                                Read More →
                            </a>
                        </div>
                    ))}

                </div>
            </div>

        </>
    )
}

export default Boxes