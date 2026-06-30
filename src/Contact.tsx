import {FaLinkedin, FaInstagram, FaFacebook, FaTwitter,FaPhone,FaEnvelope,FaLocationArrow, FaLink} from 'react-icons/fa';

function Contact() {
    return (

        <section className="bg-green-900 px-8 text-white ">
            <div className="flex gap-10 py-4 border-b-2 border-gray-400">
            <div>
                <h3 className="text-xl font-semibold">EcoBuild</h3>
                <p className="  text-sm">Building a Greener Future</p>
                <p className="text-sm max-w-sm py-4">Sustainable Solutions for a Better Tomorrow. Let's build a greener tomorrow together!</p>
                <div className="flex gap-4 text-3xl rounded-full  text-green-800">
                    <FaLinkedin className="hover:text-green-400 border-2 bg-white border-white rounded-full" />
                    <FaInstagram className="hover:text-green-400 border-2 bg-amber-50 border-white rounded-full" />
                    <FaFacebook className="hover:text-green-400 bg-white border-2 border-white rounded-full" />
                    <FaTwitter className="hover:text-green-400 bg-white border-2 border-white rounded-full" />
                </div>
            </div>
            <div>
                <h3 className="text-md ">QUICK LINKS</h3>
                <ul className="text-sm  ">
                    <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li> <a href="/services">Services</a></li>
        <li> <a href="/Projects">Projects</a></li>
        <li> <a href="/Sustainability">Sustainability</a></li>
        <li><a href="/Resources">Resources</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
            </div>
            <div className="text-sm">
                <h3 className="text-md ">SERVICES</h3>
                <p className="py-2">Green building solutions</p>
                <p>Eco-friendly construction</p>
                <p className="py-2">Sustainable design and architecture</p>
                <p>Energy-efficient retrofitting</p>
                <p className="py-2">Environmental impact assessments</p>
                <p>LEED certification consulting</p>
            </div>
            <div className="text-sm">
                <h3 className="text-md ">RESOURCES</h3>
                <p className="py-2">Case studies</p>
                <p className="">White papers</p>
                <p className="py-2">Blog posts</p>
                <p className="">Webinars</p>
                <p className="py-2">Guides and tutorials</p>
                <p className="">Industry reports</p>

            </div>
            <div>
                <h3 className="text-md ">GET IN TOUCH</h3>
                <p className="flex items-center py-2 gap-2"><FaLocationArrow /> 123 Green Street, Eco City</p>
                <p className="flex items-center gap-2"><FaPhone /> (123) 456-7890</p>
                <p className="flex items-center py-2  gap-2"><FaEnvelope /> info@ecobuild.com</p>
                <p className="flex items-center gap-2"><FaLink /> www.ecobuild.com</p>
            </div>
</div>
<div className="flex text-sm gap-180 py-2">
    <p className="">&copy; 2026 EcoBuild. All rights reserved.</p>
    <div className="flex gap-2 divide-x-2 px-2  divide-gray-400 ">
        <p>Privacy Policy &nbsp;</p>
        <p>Terms of Service</p>
    </div>
    
</div>
        </section>
    )}

    export default Contact;