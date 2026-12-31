import { Fragment, useEffect } from 'react';
import aos from 'aos';

const Projecttwo = () => {
  useEffect(()=> {
    aos.init({duration: 1500})
  },[])
  return (
    <div className="w-screen h-screen bg-[#fffaf0]">
      <div className='relative -bottom-1/3 align-center text-center'>
      <header data-aos="fade-in"  data-aos-delay="0" className="
      text-black font-bold text-4xl md:text-5xl lg:text-6xl text-center mb-8">
        漫画推荐项目（进行中）
      </header>
      <Fragment data-aos="fade-in"  data-aos-delay="200">
    </Fragment>
      <h3
      className='font-bold text-xl md:text-2xl lg:text-3xl mt-16'>这是个啥</h3>
      <p data-aos="fade-in"  data-aos-delay="600"
      className='mt-12 text-center mb-12 w-auto px-40'>
      拿 Python 爬虫攒了一套漫画库，标题、题材、评分都收在里面，然后照着 Spotify「每周发现」的思路做个网页应用，专门给你推可能对胃口的漫画。技术栈是 Python、Next.js、Supabase 加 Tailwind。
      </p>
      <p>还在打磨中，写好了再放链接。</p>
      </div>
    </div>
  );
}

export default Projecttwo;
