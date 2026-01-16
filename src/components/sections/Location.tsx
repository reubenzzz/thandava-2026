"use client";

export default function Location() {
    return (
        <section id="location" className="relative h-screen bg-brand-charcoal flex flex-col md:flex-row">
            <div className="md:w-1/2 flex flex-col justify-center p-10 md:p-20 bg-brand-black z-10">
                <h2 className="font-ritual text-4xl text-brand-gold mb-6">LOCATE THE DIVINE</h2>
                <p className="font-sans text-gray-400 mb-8 leading-relaxed">
                    Mar Baselios Christian College of Engineering and Technology<br />
                    Peermade, Idukki District<br />
                    Kerala, India - 685531
                </p>
                <div className="h-1 w-20 bg-brand-red mb-8"></div>
                <p className="text-gray-500 font-mono text-sm">
                    Nestled in the hills. Follow the beats.
                </p>
            </div>

            <div className="md:w-1/2 h-full relative">
                <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3935.5381223945536!2d76.99266131479868!3d9.544521993139366!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b06366579309867%3A0xa06764d9b6264560!2sMar%20Baselios%20Christian%20College%20of%20Engineering%20and%20Technology!5e0!3m2!1sen!2sin!4v1676648057106!5m2!1sen!2sin"
                    className="absolute inset-0 w-full h-full grayscale hover:grayscale-0 transition-all duration-700"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                ></iframe>
                <div className="absolute inset-0 bg-brand-red mix-blend-multiply opacity-20 pointer-events-none"></div>
            </div>
        </section>
    );
}
