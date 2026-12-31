import React, { useState } from "react";
import cat from './Images/cat.png';
import coc from './Images/clashofclans.png';

const Me = () => {
  return (
    <div className='mt-8 mx-auto w-3/4 lg:w-2/4 h-[50svh] text-sm md:text-lg lg:text-xl'>
      <div className="text-start">
        <p className="leading-relaxed">
          你好，我是 shane wei，欢迎溜达到我在互联网上的这个小角落。平时折腾的项目、踩过的坑和刚学明白的东西，都会慢慢往这儿放。
        </p>
      </div>

      <div className="text-start mt-10">
        <p className="leading-relaxed">
          这一块先占个坑，等手头理顺了再把经历、技能和项目一个个补进来。
        </p>
      </div>
    </div>
  )
}

const Hobbies = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [showImage, setShowImage] = useState(false);

  const handleMouseMove = (e) => {
    const x = e.clientX;
    const y = e.clientY;

    setPosition({ x, y });
  };

  const handleMouseEnter = () => {
    setShowImage(true);
  };

  const handleMouseLeave = () => {
    setShowImage(false);
  };

  return (
    <div className='mt-8 mx-auto w-3/4 lg:w-2/4 h-[50svh] text-sm md:text-lg lg:text-xl'>
      <div className="text-start">
        <p className="leading-relaxed">
          下班之后，我挺爱瞎折腾点别的。最近一头扎进了攀岩，正老老实实打基本功呢——如果你也有什么对新手友好的野路子或经验，欢迎随时丢给我。
        </p>
      </div>

      <div className="mt-10 text-start">
        <p className="leading-relaxed">
          别的消遣也就那几样：看看书、刷刷<a target='_blank' rel='noopener noreferrer' href='https://myanimelist.net/' className="font-bold font-satoshi italic pr-1 -ml-1 text-sumi hover:text-sumi-dark dark:text-white">漫画</a>、游个泳，或者去健身房出出汗。
        </p>
      </div>

      <div className="mt-10 text-start">
        <p className="leading-relaxed">
          最近没怎么碰游戏，不过说起来我还挺得意自己把
          <a
            target="_blank"
            href='https://supercell.com/en/games/clashofclans/'
            className="pl-1 font-bold font-satoshi italic pr-1 text-sumi hover:text-sumi-dark dark:text-white"
            rel="noopener noreferrer"
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            《部落冲突》
          </a>
          给打通了。
          {showImage && (
            <div
              className="absolute pointer-events-none transform z-50"
              style={{
                top: position.y,
                left: position.x,
              }}
            >
              <img
                src={coc}
                alt="悬停预览图"
                className="w-[128] h-32 object-cover rounded-md shadow-lg opacity-90"
              />
            </div>
          )}
          现在时间没以前富裕了，但当年 Supercell 家其他几款也没少玩。
        </p>
      </div>
    </div>
  )
}

const Self = () => {
  return (
    <div className='mt-8 mx-auto w-3/4 lg:w-2/4 h-[50svh] text-sm md:text-lg lg:text-xl'>
      <div className="text-center">
        <p className="leading-relaxed">
          你好，我是 shane wei，欢迎来我在互联网上的小角落坐坐。
        </p>
        <p className="my-8 leading-relaxed">
          这边还会一点点往里填东西，谢谢你能点进来看看。
        </p>

        <img
          src={cat}
          alt="一只猫的插画"
          className="mx-auto my-6"
        />
      </div>
    </div>
  )
}

const More = ({selected, setSelected}) => {

    return(
        <section id='more' className="relative top-[10%]
        text-center mt-4 mb-6 md:mb-12 text-md sm:text-lg md:text-xl dark:text-white">
          <div className="flex justify-center h-min mb-2">
            <p className="font-bold mr-1 md:mr-1">关于我的</p>

            <button
              className={`mr-2 md:mr-4 ${selected === "work" ? "font-bold" : "opacity-30"}`}
              onClick={() => setSelected("work")}
            >
              工作
            </button>
            <button
              className={`mr-2 md:mr-4 ${selected === "hobbies" ? "font-bold" : "opacity-30"}`}
              onClick={() => setSelected("hobbies")}
            >
              爱好
            </button>
            <button
              className={`mr-2 md:mr-4 ${selected === "self" ? "font-bold" : "opacity-30"}`}
              onClick={() => setSelected("self")}
            >
              自我
            </button>
          </div>
          <div className="flex justify-center align-center">
                {selected === "work" ?
                  <div className="">
                    <Me/>
                   </div>
                  : "" }
                {selected === "hobbies" ? <Hobbies/> :"" }
                {selected === "self" ? <Self/> :"" }
                {selected === null ? "" :"" }
          </div>
        </section>
    )
}

export default More
