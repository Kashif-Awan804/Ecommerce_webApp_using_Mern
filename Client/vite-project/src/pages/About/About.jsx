import React from 'react';


 function About() {
    return (
        <>
       
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="bg-blue-600 text-white py-16 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl font-bold mb-4">About Us</h1>
                    <p className="text-xl">Your trusted partner for quality products and exceptional service</p>
                </div>
            </div>

            {/* Main Content */}
            <div className="max-w-4xl mx-auto px-4 py-16">
                {/* Our Story */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold mb-6 text-gray-800">Our Story</h2>
                    <p className="text-gray-600 leading-relaxed mb-4">
                        Founded in 2023, we started with a simple mission: to provide high-quality products at affordable prices. What began as a small venture has grown into a trusted ecommerce destination for thousands of customers.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        We believe in putting our customers first and delivering excellence in every interaction.
                    </p>
                </section>

                {/* Why Choose Us */}
                <section className="mb-16">
                    <h2 className="text-3xl font-bold mb-8 text-gray-800">Why Choose Us?</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-xl font-semibold mb-3 text-blue-600">Quality Products</h3>
                            <p className="text-gray-600">Curated selection of premium products from trusted suppliers.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-xl font-semibold mb-3 text-blue-600">Fast Shipping</h3>
                            <p className="text-gray-600">Quick and reliable delivery to your doorstep.</p>
                        </div>
                        <div className="bg-white p-6 rounded-lg shadow">
                            <h3 className="text-xl font-semibold mb-3 text-blue-600">24/7 Support</h3>
                            <p className="text-gray-600">Dedicated customer service team always ready to help.</p>
                        </div>
                    </div>
                </section>

                {/* Contact Section */}
                <section className="bg-blue-50 p-8 rounded-lg text-center">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">Get In Touch</h2>
                    <p className="text-gray-600 mb-6">Have questions? We'd love to hear from you.</p>
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition">
                        Contact Us
                    </button>
                </section>
            </div>
        </div>
        </>
    );
}

export default About;
