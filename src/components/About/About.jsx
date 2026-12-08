import React from 'react';
import ReactTypingEffect from 'react-typing-effect';
import Tilt from 'react-parallax-tilt';
import profileImage from '../../assets/my-photo.jpg';

const About = () => {
  return (
    <section
      id="about"
      className="py-4 px-[7vw] lg:px-[10vw] 2xl:px-[18vw] font-sans mt-16 md:mt-24 lg:mt-32"
    >
      <div className="flex flex-col-reverse xl:flex-row justify-between items-center gap-10 xl:gap-0">

        {/* Left Side */}
        <div className="w-full min-w-0 xl:w-1/2 text-center md:text-left">

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
            Hi, I am
          </h1>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
            Pinky Pal
          </h2>
          <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
            <span className="text-white">I am a </span>
            <ReactTypingEffect
              text={[
                'Full Stack Developer',
                'Frontend Developer',
                'Backend Developer',
                'MERN Stack Developer'
              ]}
              speed={100}
              eraseSpeed={50}
              typingDelay={500}
              eraseDelay={2000}
              cursorRenderer={(cursor) => (
                <span className="text-[#8245ec]">{cursor}</span>
              )}
            />
          </h3>
          {/* <h3 className=" flex items-center text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
        <span className="text-white">I am a </span>
        <ReactTypingEffect
          text={['Frontend Developer']}
          speed={100}
          eraseSpeed={50}
          typingDelay={500}
          eraseDelay={2000}
          cursorRenderer={(cursor) => (
            <span className="text-[#8245ec]">{cursor}</span>
          )}
        />
      </h3> */}

          <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed">
Full Stack Developer with 4+ years of experience building scalable and responsive web applications. Skilled in React.js, Next.js, TypeScript, Node.js, Express.js, and MongoDB, with expertise in frontend development, REST API development and integration, and JWT-based authentication.          </p>

          <a
            href="https://drive.google.com/file/d/1doUet0SO5ohmcUvZZiVoj1H4dnSXehs_/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
            style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
            }}
          >
            DOWNLOAD CV
          </a>
        </div>

        {/* Right Side */}
        <div className="w-full xl:w-1/2 flex justify-center xl:justify-end">
          <div className="relative p-2 sm:p-3">
            <div className="absolute inset-4 sm:inset-5 rounded-full bg-purple-600/35 blur-2xl" />
            <Tilt
              className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 xl:w-[28rem] xl:h-[28rem] rounded-full border border-purple-400/70 bg-[#100a24] p-1.5 sm:p-2 shadow-[0_20px_70px_rgba(130,69,236,0.30)] ring-4 ring-purple-500/10 flex items-center justify-center overflow-hidden"
              tiltMaxAngleX={12}
              tiltMaxAngleY={12}
              perspective={1000}
              scale={1.04}
              transitionSpeed={900}
              gyroscope={true}
            >
              <img
                src={profileImage}
                alt="Pinky"
                className="w-full h-full rounded-full object-cover object-[50%_55%] scale-90"
              />
            </Tilt>
          </div>
        </div>

      </div>
    </section>
    // <section
    //   id="about"
    //   className="py-4 px-[7vw] md:px-[7vw] lg:px-[20vw] font-sans mt-16 md:mt-24 lg:mt-32"
    // >
    //   <div className="flex flex-col-reverse md:flex-row justify-between items-center">

    //     <div className="md:w-1/2 text-center md:text-left mt-8 md:mt-0">

    //       <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-2 leading-tight">
    //         Hi, I am
    //       </h1>

    //       <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
    //         Pinky Pal
    //       </h2>

    //       <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
    //         <span className="text-white">I am a </span>
    //         <ReactTypingEffect
    //           text={[
    //             'Frontend Developer',
    //           ]}
    //           speed={100}
    //           eraseSpeed={50}
    //           typingDelay={500}
    //           eraseDelay={2000}
    //           cursorRenderer={(cursor) => (
    //             <span className="text-[#8245ec]">{cursor}</span>
    //           )}
    //         />
    //       </h3>

    //       <p className="text-base sm:text-lg md:text-lg text-gray-400 mb-10 mt-8 leading-relaxed pe-5">
    //         Frontend Developer with 3.5+ years of experience building responsive and interactive web applications. Basic knowledge of backend technologies, currently growing towards full-stack development.
    //       </p>

    //       <a
    //         href="https://drive.google.com/file/d/1ZTbEijzCdE-fCbaNkN6AAEZOO-kUltqM/view?usp=sharing"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //         className="inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105"
    //         style={{
    //           background: 'linear-gradient(90deg, #8245ec, #a855f7)',
    //           boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
    //         }}
    //       >
    //         DOWNLOAD CV
    //       </a>

    //     </div>

    //     <div className="md:w-1/2 flex justify-center md:justify-end">
    //       <Tilt
    //         className="w-48 h-48 sm:w-64 sm:h-64 md:w-[30rem] md:h-[30rem] border-4 border-purple-700 rounded-full"
    //         tiltMaxAngleX={20}
    //         tiltMaxAngleY={20}
    //         perspective={1000}
    //         scale={1.05}
    //         transitionSpeed={1000}
    //         gyroscope={true}
    //       >
    //         <img
    //           src={profileImage}
    //           alt="Pinky"
    //           className="w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]"
    //         />
    //       </Tilt>
    //     </div>
    //   </div>
    // </section>
  );
};

export default About;
