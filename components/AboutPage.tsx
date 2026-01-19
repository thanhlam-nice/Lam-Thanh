import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <>
      {/* Spacer for Fixed Header */}
      <div className="h-20"></div>

      {/* Hero Section */}
      <section className="relative h-[60vh] w-full bg-gray-200 overflow-hidden group">
        <img 
          alt="Modern Kitchen Interior" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBS0MS7eJCO3qOyhdPi3uLxwwEW6RDfoYnQn6g49JRmZbQTh5Q23whZw1y9vGnULeLHru6VDvlhn5hOKW9kFJaGWZaotkBUWGjZ7aQXTZbY231AeLFbN35U5Dmq8fhAQyhHVKrMUGdBiOQccLzLmyzgCyTvRzj28M-8Q2h9KQ21le8s9faICJ3Xm3eOy40RXfhDaETTfY0CaY7TZs3gHTFh-P7M4Csu0uvt8ALCRiLr5BUP6sla5HiSLaDB8SfeOy8auVxel8mwxCQ"
        />
        <div className="absolute inset-0 hero-overlay flex items-center justify-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white uppercase tracking-widest text-center px-4 font-sans drop-shadow-lg">
            Giới Thiệu Về Nam Sơn Design
          </h1>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-16 px-6 md:px-12 max-w-5xl mx-auto text-center">
        <h2 className="text-xl md:text-2xl font-bold uppercase text-[#C4B298] mb-4 tracking-wider">
            Nam Sơn Design
        </h2>
        <p className="text-gray-600 dark:text-gray-300 font-medium uppercase tracking-wide mb-8 text-sm md:text-base">
            Là đơn vị tư vấn thiết kế và thi công xây dựng kiến trúc - nội thất chuyên nghiệp đa dạng các thể loại công trình:
        </p>
        <p className="text-gray-500 dark:text-gray-400 font-bold text-sm tracking-widest mb-12">
            CĂN HỘ – NHÀ PHỐ – BIỆT THỰ – SPA – SHOP – BEAUTY SALON
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center text-left">
          <div className="relative rounded-lg overflow-hidden shadow-xl">
            <img 
              alt="Interior Design Example" 
              className="w-full h-auto" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJhQL-dWz5D4rE9V3u9a6ztSHQ1cA0W_x5y2ahBsChtKE61bwzHMKgfbhHmyXpU83m2yLUimb9HLbKFsHQBVyf0wod-3QG0LAtJcgFj6Tk17ugFLb2-IvAJuvZF_ficES21x27VnTYQleIr4TQDtkank-zd-h8QRbgzfApV7pZg4OKTMAgj4Q9ZuVDT7gP2nCgctXwweKvGi_amfbEH1uk2B2w9-pxK5Hmd_BQmOfk-CesEgywtxPTfxa-5MDnJLAw_vGEhZrre5o"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/20">
              <div className="border-2 border-white p-4">
                <span className="text-white font-display text-2xl font-bold">NAM SON DESIGN</span>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-[#Fdfcf8] dark:bg-surface-dark p-6 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm italic">
                  Với phương châm "Mang đến cho bạn những không gian vẹn tròn", chúng tôi đã, đang và sẽ tạo ra những không gian trọn vẹn nhất để khách hàng có thể tận hưởng và trải nghiệm cuộc sống.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-sm">
                  "Vẹn tròn" không chỉ là nội thất đẹp, công năng cao, không chỉ là kết hợp hài hòa với yếu tố phong thủy, không chỉ thể hiện được cá tính và phong cách của khách hàng mà còn là với chi phí hợp lý nhất.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-white dark:bg-surface-dark py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-[#C4B298] mb-8 uppercase font-display">Dịch Vụ</h2>
          <p className="mb-8 text-gray-700 dark:text-gray-300 text-sm md:text-base">
              Nam Sơn Design đảm nhận trọn gói các quy trình từ thiết kế kiến trúc & nội thất xuyên suốt đến các khâu thi công xây dựng hoàn thiện bao gồm:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm md:text-base">
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-primary mr-2 font-bold">+</span>
                <span className="font-bold text-gray-800 dark:text-white">Thiết kế kiến trúc & nội thất</span>
              </li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Xác định mong muốn, nhu cầu của khách hàng</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Khảo sát không gian</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Tư vấn về kiến trúc & nội thất phù hợp, ngân sách dự trù,...</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Lập kế hoạch và thiết kế phối cảnh 3D</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Xây dựng hồ sơ thiết kế</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• ....</li>
            </ul>
            <ul className="space-y-3">
              <li className="flex items-start">
                <span className="text-primary mr-2 font-bold">+</span>
                <span className="font-bold text-gray-800 dark:text-white">Thi công xây dựng, thi công nội thất:</span>
              </li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Quản lý và giám sát tiến trình thi công</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Hoàn thiện và bàn giao dự án</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Nhận phản hồi và đánh giá cuối cùng</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• Các dịch vụ hậu mãi khác</li>
              <li className="pl-5 text-gray-600 dark:text-gray-400">• ....</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 px-6 md:px-12 bg-background-light dark:bg-background-dark">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          <div className="md:col-span-8">
            <h2 className="text-3xl font-bold text-[#C4B298] mb-6 uppercase font-display">Sứ Mệnh</h2>
            <div className="space-y-4 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed text-justify">
              <p>Sức khỏe của mỗi người là một trong những nguyên nhân dẫn đến hạnh phúc, thịnh vượng và thành công của con người. Việc có một môi trường sống chất lượng đóng góp một phần quan trọng thế hiện thước đo này.</p>
              <p>Nhận thức được điều đó, Nam Sơn Decor hiểu sâu sắc sứ mệnh của chúng tôi trong việc truyền tải chất lượng vào không gian sống với phương châm <strong className="text-primary dark:text-primary">“Mang đến cho bạn những không gian vẹn tròn”</strong> bằng việc sáng tạo và thiết kế kiến trúc, thi công xây dựng những không gian trọn vẹn, tiện nghi và tinh tế mà vẫn phù hợp với từng sở thích và phong cách của từng khách hàng.</p>
              <p>Với nhiều năm kinh nghiệm trong lĩnh vực <strong>thiết kế kiến trúc và thi công nội thất</strong>, Nam Sơn Decor hiểu rằng mỗi khách hàng đều có nhu cầu và mong muốn riêng, về việc giải quyết các vấn đề trong không gian sống và làm sao để giải được bài toán về không gian này mà vẫn trong ngân sách đã dự trù?.</p>
              <p>Từ đó, chúng tôi thách thức các giới hạn bằng cách tích hợp nhiều thiết kế sáng tạo, công nghệ cải tiến và mong muốn áp dụng sức mạnh của thiết kế để tạo ra sự thay đổi tích cực, cân bằng và thoải mái cho mọi người.</p>
              <p>Với những nỗ lực không ngừng từ những năm đầu thành lập startup, Nam Sơn Decor đã được <strong>khách hàng tin tưởng</strong> và <strong>đồng hành qua hơn 100 dự án Căn hộ, Nhà phố, Spa, Shop, Beauty Salon</strong> tại TP.HCM và các tỉnh thành lân cận.</p>
            </div>
          </div>
          <div className="md:col-span-4 flex justify-center">
            <div className="w-64 h-64 bg-[#C4B298] rounded-full flex items-center justify-center relative overflow-hidden shadow-lg">
              <img 
                alt="Mission Abstract" 
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-multiply" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCBV7usvo0hR4DH9-ZEZPhpG46esyLBIRBYFixjhSXvFXpLI-lbvh2983tZrqAqkb6VJbvU2-uMgO8HVc3ky69IY6bOzF_K7AuM1cC17_AmEwCxlRorjICm4vUiLm9xvWS_yyyLaIwfinRNjFS2vHKEMvdvDRzXopmhvD7kIDcoJDawhHzPRX7d0yYxWxA3eQnPeOv24Ljal3McclKRTIX6MmSun22WDBlnY4liFTO5dx5kTWZnDRlOER0aF_H6E2OG7Y-XvKWoLk"
              />
              <div className="relative z-10 font-display text-4xl italic font-bold text-white text-center p-4">
                  Nam Son<br/><span className="text-sm font-sans font-light tracking-widest not-italic uppercase">Decor</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-white dark:bg-zinc-900 py-16 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-[#5c4d3c] dark:text-[#C4B298] mb-12 uppercase font-display">Tại sao bạn nên chọn Nam Sơn Design?</h2>
          <ul className="space-y-4 text-sm md:text-base text-gray-700 dark:text-gray-300">
            <li className="flex items-start">
              <span className="text-primary mr-3 text-lg">•</span>
              <span><strong>Nam Sơn Design hiểu được giá trị và sở thích nghệ thuật của bạn.</strong> Cách tiếp cận Thiết kế và thi công trọn gói kiến trúc & nội thất chuyên nghiệp bắt đầu khi chúng tôi đi sâu vào trái tim và tâm hồn của khách hàng, để tìm hiểu nhất những gì thể về tính cách, giá trị và niềm tin của họ, sau đó thể hiện một cách trực quan và sáng tạo.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-3 text-lg">•</span>
              <span>Nam Sơn Design sở hữu một <strong>đội ngũ thiết kế trẻ, chuyên nghiệp và sáng tạo</strong>, liên tục cập nhật các xu hướng nội thất mới nhất của quốc tế để có thể đem đến cho khách hàng sự đa dạng về phong cách và thể hiện được cá tính qua từng không gian.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-3 text-lg">•</span>
              <span>Chúng tôi luôn <strong>chú trọng việc tối ưu hóa chi phí</strong> thông qua việc hiệu quả hóa sử dụng vật liệu và công năng của mỗi dự án. Xây dựng dự toán dựa trên nhu cầu cụ thể của khách hàng và kiểm soát một cách nghiêm ngặt các chi phí phát sinh.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-3 text-lg">•</span>
              <span><strong>Cam kết tuân thủ tiến độ</strong> một cách chính xác cho mọi giai đoạn của dự án, từ thiết kế cho đến thi công. Nam Sơn Decor luôn đưa ra lịch trình cụ thể cho việc hoàn thành từng phần công việc nhỏ, giúp khách hàng yên tâm và có khả năng quản lý kế hoạch an cư và kinh doanh một cách linh hoạt.</span>
            </li>
            <li className="flex items-start">
              <span className="text-primary mr-3 text-lg">•</span>
              <span><strong>Cam đoan về chất lượng</strong> với một đội ngũ thi công giàu kinh nghiệm đã hoạt động trong ngành trong suốt 20 năm. Đảm bảo rằng vật liệu sẽ phù hợp với tư vấn ban đầu và sản phẩm cuối cùng sẽ được sản xuất một cách tỉ mỉ, chặt chẽ tại xưởng nội thất của Nam Sơn Decor, có diện tích lên đến 500 m2 tại quận 12.</span>
            </li>
          </ul>
          <div className="mt-12 text-center text-sm font-semibold text-gray-600 dark:text-gray-400 italic">
              Những năm gần đây, Nam Sơn Decor dần thể hiện được uy tín, sự chuyên nghiệp khi vinh dự được đồng hành và xuất hiện trên những chương trình, bài báo, tạp chí uy tín về lĩnh vực kiến trúc nội thất:
          </div>
        </div>
      </section>

      {/* Press/Media */}
      <section className="py-12 px-6 md:px-12 bg-background-light dark:bg-background-dark border-t dark:border-gray-700">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12">
          <div className="w-full md:w-1/2">
            <ul className="space-y-6 text-sm text-gray-700 dark:text-gray-300">
              <li>• Xuất hiện trên chương trình “Không gian xanh” của VTV3 với thiết kế “Phong cách Wabi Sabi Nhật Bản cộng hưởng sắc nâu trầm trong căn hộ 75m2”.</li>
              <li>• Thiết kế ngôi nhà Coastal Farmhouse của nữ CEO Đặng Kim Phượng được giới thiệu trên tạp chí Harper’s BAZAAR Vietnam in và phát hành online số tháng 06/2022.</li>
              <li>• Top 10 Interior Design Award 2022 – giải thưởng thường niên của Kiến Việt Media “Phong cách Wabi Sabi Nhật Bản cộng hưởng sắc nâu trầm trong không gian căn hộ 75m2”.</li>
              <li>• Top 10 Interior Design Award 2022 – giải thưởng thường niên của Kiến Việt Media “Không gian căn hộ trẻ trung với những sắc màu”.</li>
            </ul>
          </div>
          <div className="w-full md:w-1/2 flex flex-col items-center md:items-end space-y-4">
            <div className="relative w-full aspect-video rounded-lg overflow-hidden shadow-lg group cursor-pointer mb-6">
              <img 
                alt="Video thumbnail" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCFna_4MP1fX7i2fcL__Iz3vMSg_QXV7J_OBxdNP6cPv9ujo3COWiwKtT4xn9BKTrdFvPtj0TexO1cJ8o6ToywwDx7dGXhcMUzFVLKixzt1wCVnmxikzB35Kq0Mb4Gnk2h_rqMzXu7MJkYs_HfQ2f_AaR2psCtqCQERtIqmYenpKUT0VYWH6lMyC0NUsDPPx5hmGWLLrYNySeILg6LbmzfQDIgf6dI55RcE_r-_-C1bBnDoe_LiCa8hSnwYTDVULGN16hwbjh46n3o"
              />
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white group-hover:bg-black/30 transition">
                <span className="material-symbols-outlined text-6xl opacity-80 group-hover:opacity-100 transition">play_circle</span>
                <div className="mt-2 text-center">
                  <h3 className="font-bold text-lg">Tìm Hiểu Căn Hộ</h3>
                  <p className="text-sm">Phong Cách Wabi Sabi</p>
                </div>
              </div>
            </div>
            <div className="w-full space-y-3 pl-0 md:pl-12">
              <div className="flex justify-between items-center text-sm border-b border-gray-200 dark:border-gray-700 pb-2">
                <span className="text-gray-600 dark:text-gray-400 truncate pr-4">Tạp chí Harper's BAZZAR</span>
                <button className="bg-[#C4B298] hover:bg-[#a39076] text-white px-3 py-1 text-xs rounded transition shrink-0">Xem tại đây</button>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-gray-200 dark:border-gray-700 pb-2">
                <span className="text-gray-600 dark:text-gray-400 truncate pr-4">Giải thưởng Kiến Việt Media</span>
                <button className="bg-[#C4B298] hover:bg-[#a39076] text-white px-3 py-1 text-xs rounded transition shrink-0">Xem tại đây</button>
              </div>
              <div className="flex justify-between items-center text-sm border-b border-gray-200 dark:border-gray-700 pb-2">
                <span className="text-gray-600 dark:text-gray-400 truncate pr-4">Báo Vietnamnet: Nhà đẹp</span>
                <button className="bg-[#C4B298] hover:bg-[#a39076] text-white px-3 py-1 text-xs rounded transition shrink-0">Xem tại đây</button>
              </div>
              <div className="flex justify-between items-center text-sm pb-2">
                <span className="text-gray-600 dark:text-gray-400 truncate pr-4">Báo VNExpress: Không gian sống</span>
                <button className="bg-[#C4B298] hover:bg-[#a39076] text-white px-3 py-1 text-xs rounded transition shrink-0">Xem tại đây</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-white dark:bg-surface-dark py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-6xl text-[#C4B298] font-display">“</span>
          <h2 className="text-sm font-bold text-[#C4B298] uppercase tracking-widest mb-10 -mt-8">Khách hàng nói về Nam Sơn Design</h2>
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full overflow-hidden mb-6 border-2 border-[#C4B298]">
              <img 
                alt="Customer Avatar" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz01XFwj1Whmd6RC6yJnidXq4UCiotMV23zBxJJDeor-jRyaqipEUW_yDvbYWYbmiMsP3dYDHs74AKCAdNZC4J80KorfnkARJ5dD5Ry5jnrv7O8DFCMNcxnIsUOLNRmFOgT3y6gfZp1_Hg78pI2Ljp2USX_PQnpTIvStf8FYbYRuYxOchi2Cvc6vXlvPauX7doR8XEvyzTG24AC_KtKv1FRItzLOUfgGmMAyBvQd17w-bEUBu7iRvpV_doF2q_xDHOMTKw8oZlwj4"
              />
            </div>
            <blockquote className="text-gray-600 dark:text-gray-300 italic mb-6 text-sm md:text-base px-4 md:px-20 leading-relaxed">
                "Đội ngũ thiết kế nhiệt tình, hiểu ý khách hàng, làm việc chuyên nghiệp. Thực hiện sớm hơn cả tiến độ hợp đồng nhưng sản phẩm lại rất chỉnh chu. Chi phí thi công tốt, đúng với chất lượng sản phẩm, và mức độ hoàn thiện 90% so với bản thiết kế. Mình rất sẵn lòng giới thiệu khách về dịch vụ của công ty Nam Sơn Design."
            </blockquote>
            <div className="text-xs">
              <p className="font-bold text-gray-800 dark:text-gray-200">Chị Lý Nhựt Khanh</p>
              <p className="text-[#3b82f6]">Nhà phố Gò Vấp</p>
            </div>
            <div className="flex mt-8 space-x-2">
              <button className="text-gray-400 hover:text-primary"><i className="fas fa-chevron-left"></i></button>
              <span className="inline-block w-2 h-2 rounded-full bg-primary"></span>
              <span className="inline-block w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></span>
              <span className="inline-block w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></span>
              <span className="inline-block w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></span>
              <span className="inline-block w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></span>
              <button className="text-gray-400 hover:text-primary"><i className="fas fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </section>

      {/* Promotion Card */}
      <section className="py-16 px-4 bg-background-light dark:bg-background-dark">
        <div className="max-w-5xl mx-auto bg-[#D5C7B3] dark:bg-[#5c4d3c] relative rounded overflow-hidden shadow-xl">
          <div className="grid grid-cols-1 md:grid-cols-2">
            <div className="p-10 md:p-16 flex flex-col justify-center text-center md:text-left text-white">
              <h3 className="text-xl md:text-2xl font-bold uppercase mb-4 tracking-wider">Nam Sơn Design Ưu Đãi Đặc Biệt</h3>
              <p className="text-sm md:text-base mb-2">Mua nội thất từ các thương hiệu lớn với chiết khấu hấp dẫn</p>
              <p className="text-base md:text-lg font-bold mb-2">Khấu trừ 50% phí thiết kế khi khách hàng thi công*.</p>
              <p className="text-sm md:text-base font-bold mb-8">Bảo hành nội thất 1 – 3 năm.</p>
              <div className="flex flex-col items-center md:items-start space-y-4">
                <button className="bg-white text-[#D5C7B3] dark:text-[#5c4d3c] px-6 py-2 text-xs font-bold uppercase tracking-widest hover:bg-gray-100 transition rounded-sm">Liên hệ ngay</button>
                <div className="flex space-x-4 mt-2">
                  <a className="w-8 h-8 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#D5C7B3] transition" href="#"><i className="fab fa-facebook-f"></i></a>
                  <a className="w-8 h-8 rounded-full border border-white flex items-center justify-center hover:bg-white hover:text-[#D5C7B3] transition" href="#"><i className="fas fa-comment"></i></a>
                </div>
              </div>
            </div>
            <div className="hidden md:block relative bg-white">
              <img 
                alt="Gift Promotion" 
                className="absolute inset-0 w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMWtWSzloK0p3iCHPjQhvWvZxDYAoSyLH9fIijQ9MePl1QkEo2EB5Lkgczm9vHrMOpY7mAdV3h6M7Is1LbnC6puzG3d7Iwc2Anwtsjlpm8Bdgzvmlc3g5rAGKg4OrmHr0yVfwiZuaZzA53-lEFnPw1aPuF1Y1xMmQ1hm1Yxutv2XJVvNaOxZjjUT5HlqcDF8sWdOkNmINQjYuwAckPFmVGMqeL1xpfNsgb9vUpl3nz1mZmPfHBPgck4AsJG0uWOONBMhTi_47zRcE"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Icons */}
      <section className="py-16 bg-background-light dark:bg-background-dark">
        <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center group">
            <span className="material-symbols-outlined text-5xl text-gray-400 group-hover:text-primary transition mb-3">diamond</span>
            <span className="text-xs md:text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider group-hover:text-primary transition">Chuyên nghiệp</span>
          </div>
          <div className="flex flex-col items-center group">
            <span className="material-symbols-outlined text-5xl text-gray-400 group-hover:text-primary transition mb-3">inventory_2</span>
            <span className="text-xs md:text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider group-hover:text-primary transition">Trọn gói</span>
          </div>
          <div className="flex flex-col items-center group">
            <span className="material-symbols-outlined text-5xl text-gray-400 group-hover:text-primary transition mb-3">check_circle</span>
            <span className="text-xs md:text-sm font-bold text-gray-500 dark:text-gray-400 uppercase tracking-wider group-hover:text-primary transition">Hiệu quả</span>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;