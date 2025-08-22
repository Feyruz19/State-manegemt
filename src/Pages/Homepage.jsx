import { useLocation, useNavigate } from "react-router-dom"
import Card from "../components/Card";

const Homepage = () => {
    const location = useLocation();
    const { email, password } = location.state || {};

    const blogs = [
        {
            id: 1,
            title: "The Impact of Technology on the Workplace: How Technology is Changing",
            category: "Tech",
            author: 'Tracey Wilson',
            date: '2023-10-01',
            image: "https://storage.googleapis.com/website-production/uploads/2017/10/stock-photo-guide-cheesy-celebration.jpg"
        },
        {
            id: 2,
            title: 'The Future of Work: How Technology is Shaping the Workplace',
            category: "Tech",
            author: 'John Doe',
            date: '2023-10-02',
            image: "https://t3.ftcdn.net/jpg/04/40/29/94/360_F_440299419_s4b12RfNDJvpplheVDmKdhFGJiHlAYNs.jpg"
        },
        {
            id: 3,
            title: 'Exploring the World: A Guide to the Best Travel Destinations',
            category: "Travel",
            author: 'Jane Smith',
            date: '2023-10-03',
            image: "https://media.istockphoto.com/id/1435220822/photo/african-american-software-developer.jpg?s=612x612&w=0&k=20&c=JESGRQ2xqRH9ZcJzvZBHZIZKVY8MDejBSOfxeM-i5e4="
        },
        {
            id: 4,
            title: 'The Best Travel Destinations for 2023: A Comprehensive Guide',
            category: "Travel",
            author: 'Jane Smith',
            date: '2023-10-03',
            image: "https://www.investopedia.com/thmb/63L3wPUSbnZC0_Jl9zkXi_XTzhA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Stock-For-StockWhatItIsHowItWorksExampleGettyImages-1444490817-a2b63b8fc9ca484ea8a7b08b240f2c51.jpg"
        },
        {
            id: 5,
            title: 'The Benefits of a Healthy Lifestyle: How to Live a Healthier Life',
            category: "Lifestyle",
            author: 'Emily Johnson',
            date: '2023-10-04',
            image: "https://images.pexels.com/photos/927022/pexels-photo-927022.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500"
        },
        {
            id: 6,
            title: "The Impact of Technology on the Workplace: How Technology is Changing",
            category: "Tech",
            author: 'Tracey Wilson',
            date: '2023-10-01',
            image: "https://storage.googleapis.com/website-production/uploads/2017/10/stock-photo-guide-cheesy-celebration.jpg"
        },


    ]

    return (
        <div className="w-full h-full grid grid-cols-3 gap-5 p-5">
            <div className='col-span-3 w-full h-full border-[1px] border-gray-400 rounded-lg p-5 shadow-lg shadow-black'>
                <img className='w-full h-48 object-cover mb-3 rounded-md' src="https://www.investopedia.com/thmb/63L3wPUSbnZC0_Jl9zkXi_XTzhA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Stock-For-StockWhatItIsHowItWorksExampleGettyImages-1444490817-a2b63b8fc9ca484ea8a7b08b240f2c51.jpg" alt="ecrv" />
                <h3 className='text-2xl font-bold mb-2'>Travel</h3>
                <h2 className='text-2xl font-bold mb-2'>The Best Travel Destinations for 2023: A Comprehensive Guide</h2>
                <p>Jane Smith</p>
                <p>2023-10-03</p>
            </div>
            {
                blogs.map(blog => <Card key={blog.id} item={blog} />)
            }
            <div className="flex justify-center items-center col-span-3 mt-5">
                <button className="hover: cursor-pointer border-2 border-gray-600 rounded-xl shadow-md shadow-black p-1">Load More</button>
            </div>
            <div className="w-[1475px] bg-gray-300 p-10">
                <div className="flex justify-between border-b border-gray-400 pb-8">
                    <div className="max-w-sm">
                        <h2 className="font-bold text-lg mb-4">About</h2>
                        <p className="text-sm mb-4">
                            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam
                        </p>
                        <p className="text-sm"><strong>Email:</strong> info@jstemplate.net</p>
                        <p className="text-sm"><strong>Phone:</strong> 880 123 456 789</p>
                    </div>

                    <div>
                        <h2 className="font-bold text-lg mb-4">Quick Link</h2>
                        <ul className="space-y-2 text-sm">
                            <li>Home</li>
                            <li>Write a Blog</li>
                            <li>My Blogs</li>
                            <li>Contact</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="font-bold text-lg mb-4">Category</h2>
                        <ul className="space-y-2 text-sm">
                            <li>Lifestyle</li>
                            <li>Technology</li>
                            <li>Travel</li>
                            <li>Business</li>
                            <li>Economy</li>
                            <li>Sports</li>
                        </ul>
                    </div>
                </div>

                <div className="flex justify-between items-center pt-5 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-10 h-10 bg-black rounded-full flex justify-center items-center text-white font-bold">B</div>
                        <p>MetaBlog © JS Template 2023. All Rights Reserved.</p>
                    </div>

                    <div className="flex gap-5">
                        <p>Terms of Use</p>
                        <p>Privacy Policy</p>
                        <p>Cookie Policy</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Homepage