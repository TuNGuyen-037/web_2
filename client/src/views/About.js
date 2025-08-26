import React from 'react'
import ImgKamen from '../assets/kamenrider W_2.jpg';
import Img_1 from '../assets/z5910122831848_a5dc7f065b5ef12fa022052aeef08c14.jpg';
import Img_2 from '../assets/z5854132440340_4f6fc94965350675c7b5a5e4974d5c23.jpg';
import Img_3 from '../assets/474747985_539965409053228_668597096442875210_n.jpg';

const About = () => {
  return (
    <>
      <main className="max-w-6xl mx-auto px-6 py-12">
        <section className="text-center">
          <h1 className="text-4xl font-bold mb-4 text-red-600">Về Chúng Tôi</h1>
          

        </section>

        <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
           <div className="flex flex-col justify-center">
    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">Sứ mệnh của chúng tôi</h2>
    <p className="text-gray-700 text-lg">
      Xin chào mn đã đến với ứng dụng của tôi, chúng tôi sẽ cung cấp cho bạn những công cụ tốt nhất, mong rằng bạn sẽ có những trải nghiệm tuyệt vời khi sử dụng chương trình của chúng tôi.
    </p>
  </div>
  <div className="w-full">
    <img
      src={ImgKamen}
      alt="Kamen Rider W"
      className="w-full h-full object-cover rounded-xl shadow-lg"
    />
  </div>
        </section>

        <section className="mt-16">
  <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Đội ngũ phát triển</h2>
  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <img
        src={Img_2}
        alt="dev"
        className="w-24 h-24 mx-auto mb-4 rounded-full object-cover"
      />
      <h3 className="text-lg font-semibold">Nguyễn Văn A</h3>
      <p className="text-gray-500">Frontend Developer</p>
    </div>
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <img
        src={Img_1}
        alt="dev"
        className="w-24 h-24 mx-auto mb-4 rounded-full object-cover"
      />
      <h3 className="text-lg font-semibold">Trần Thị B</h3>
      <p className="text-gray-500">Backend Developer</p>
    </div>
    <div className="bg-white p-6 rounded-lg shadow-md text-center">
      <img
        src={Img_3}
        alt="dev"
        className="w-24 h-24 mx-auto mb-4 rounded-full object-cover"
      />
      <h3 className="text-lg font-semibold">Lê Văn C</h3>
      <p className="text-gray-500">UI/UX Designer</p>
    </div>
  </div>
</section>
      </main>
    </>
  )
}

export default About
