import React from 'react';

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-background-light dark:bg-background-dark">
      <div className="container mx-auto px-4 text-center">
        <span className="material-icons text-tan-light dark:text-tan-dark text-6xl mb-4">format_quote</span>
        <h2 className="text-xl md:text-2xl font-semibold text-gray-800 dark:text-gray-100 uppercase tracking-widest mb-12">
          NAM SƠN DESIGN - NHẬN XÉT TỪ KHÁCH HÀNG
        </h2>
        <div className="max-w-3xl mx-auto">
          <div className="bg-surface-light dark:bg-surface-dark p-8 rounded shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-gray-600 dark:text-gray-300 italic mb-6 leading-relaxed">
              "Đội ngũ thiết kế nhiệt tình, hiểu ý khách hàng, làm việc chuyên nghiệp. Thực hiện sớm hơn cả tiến độ hợp đồng nhưng sản phẩm lại rất chỉnh chu. Chi phí thi công tốt, đúng với chất lượng sản phẩm, và mức độ hoàn thiện 90% so với bản thiết kế. Mình rất hài lòng giới thiệu khách về dịch vụ của công ty Nam Sơn Design."
            </p>
            <div className="flex items-center justify-center space-x-4">
              <img
                alt="Client avatar"
                className="w-12 h-12 rounded-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbMTAtNFcaqHgYD8Dxx-o0JUJEtCtvBD_aEeLXxQWC5EJtNd_9oYt8ENPxUr2TfGix6YPwIQD9iUi6VFqPJndvRzEcBd7H5RrrMxtAGe2eOjIXDMliYXjUA8hZftuxN8vKUfK2ZtPB8wvAZ9bfd85vtfrktKF_ILL9lO6KNkDIVGtci1_6CZEVF6kr4T42r4qiSQKx97k1iWJzRlhMDlU_Lqc0-3pzW3ytTGEgM7Q9gPqxRWT2hyDtZxTO8Bmqgv5AmbykCfWXC8s"
              />
              <div className="text-left">
                <p className="font-bold text-gray-800 dark:text-gray-100 text-sm">Chị Lý Nhựt Khanh</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Nhà phố Gò Vấp</p>
              </div>
            </div>
          </div>
          <div className="flex justify-center space-x-2 mt-8">
            <span className="w-2 h-2 rounded-full bg-primary cursor-pointer"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 cursor-pointer"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 cursor-pointer"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 cursor-pointer"></span>
            <span className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600 cursor-pointer"></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;