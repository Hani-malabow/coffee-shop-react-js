import React from 'react'
import about from '../assets/about.png';
import '../style/style.css'

const About = () => {
  return (
    <div>
      <h1>About Us</h1>
      <img src={about} alt="" />
      <h2>
        What Makes Our Coffee Special?</h2>
      <p>Coffee is more than just a drink; it's a way of life. With its rich aroma and robust flavor, coffee has been a daily ritual for millions of people around the world for centuries. From the exotic blends of South America to the bold flavors of Africa, coffee has a diverse range of tastes and styles to suit every palate.

        Whether you're a coffee connoisseur or just starting your journey into the world of coffee, we have something for everyone. Our website is designed to offer an immersive and interactive coffee experience, with informative articles, brewing tips, and videos to help you get the most out of your coffee.</p>
      <button>Learn More</button>


    </div>
  )
}

export default About
