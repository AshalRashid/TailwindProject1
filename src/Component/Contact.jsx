function ContactUs() {
    return (
        <div className="mt-30">
            <div className="text-center">
                <p className="text-orange-600 text-base font-medium uppercase mb-2">CONTACT US</p>
                <p className="mb-4 md:text-2xl text-xl font-medium dark:text-white">Get in Touch!</p>
                <p className="text-slate-400 dark:text-slate-300 max-w-xl mx-auto">
                    Launch your campaign and benefit from our expertise on designing and managing conversion-centered Tailwind CSS HTML pages.
                </p>
            </div>

            <section className="bg-gray-100 py-12 px-4 mt-3">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div className="md:col-span-2 bg-white p-6 rounded shadow">
                        <form className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <input
                                    type="text"
                                    placeholder="Name :"
                                    className="border  border-gray-300 rounded px-4 py-2 w-full"
                                />
                                <input
                                    type="email"
                                    placeholder="Email :"
                                    className="border border-gray-300 rounded px-4 py-2 w-full"
                                />
                            </div>
                            <input
                                type="text"
                                placeholder="Subject :"
                                className="border border-gray-300 rounded px-4 py-2 w-full"
                            />
                            <textarea
                                placeholder="Message :"
                                className="border border-gray-300 rounded px-4 py-2 w-full h-32"
                            ></textarea>
                            <button
                                type="submit"
                                className="bg-orange-600 text-white px-6 py-2 rounded hover:bg-orange-700 "
                            >
                                Send Message
                            </button>
                        </form>
                    </div>


                    <div className="space-y-7">
                        <div>
                            <h3 className="text-lg font-semibold flex items-center gap-2"> Phone</h3>
                            <p className="text-gray-600">+92 2534-468-854</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold flex items-center gap-2"> Email</h3>
                            <p className="text-gray-600">contact@example.com</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold flex items-center gap-2"> Location</h3>
                            <p className="text-gray-600">
                                C/54 Northwest Islamabad, Suite 777,
                                <br />
                                Pakistan, Karachi 444
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ContactUs;
