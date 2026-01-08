import React, { useState } from 'react'
import Title from './Title'
import { toast } from 'react-toastify';
import { motion } from "motion/react"

const Contact = () => {
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);

    formData.append("access_key", "YOUR_ACCESS_KEY_HERE");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("");
      toast.success('Form Submitted Successfully')
      event.target.reset();
    } else {
      console.log("Error", data);
      toast.error(data.message)
      setResult("");
    }
    }
  return (
    <motion.div 
    initial={{opacity: 0, y: 100}}
    whileInView={{opacity: 1, y: 0}}
    transition={{duration: 1.5}}
    viewport={{once: true}}
    className='container mx-auto py-15 px-6 md:px-10 lg:px-16 w-full overflow-hidden ' id='contact'>
        <Title title="Contact " titleSpan="With Us" text="Ready to Make a Move? Let’s Build Your Future Together" />

        <form onSubmit={onSubmit} className='flex flex-col justify-center max-w-2xl mx-auto text-gray-600 pt-8'>
            <div className='flex flex-wrap'>
                <div className='w-full md:w-1/2 text-left'>Your Name
                <input className='w-full border border-gray-500 rounded py-3 px-4 mt-2' type="text"  name="name" placeholder='Your Name' required />
                </div>

                <div className='w-full md:w-1/2 text-left md:pl-4'>Your Email
                <input className='w-full border border-gray-500 rounded py-3 px-4 mt-2' type="email"  name="email" placeholder='Your Email' required />
                </div>
            </div>
            <div className='my-6 text-left'>
                Message
                <textarea placeholder='Message' rows={8} className='w-full border border-gray-500 rounded py-3 px-4 mt-2 resize-none' name='message' required></textarea>
            </div>

            <button className='w-full max-w-[220px] mx-auto bg-blue-600 text-white px-12 py-2 mb-10 rounded'>{ result ? result : "Send Message"}</button>

        </form>
    </motion.div>
  )
}

export default Contact