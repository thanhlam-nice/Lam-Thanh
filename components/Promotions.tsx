import React from 'react';
import SectionTitle from './SectionTitle';

const Promotions: React.FC = () => {
  return (
    <section className="py-16 bg-surface-light dark:bg-surface-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-gray-100 uppercase tracking-widest relative inline-block pb-4">
                NAM SƠN DESIGN - KHUYẾN MÃI
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-24 h-0.5 bg-primary"></span>
            </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="relative h-64 overflow-hidden group">
            <img
              alt="Turnkey solution promo"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-50"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCat90HNP__XvbW9Z_xNq8OAaoAIdvmTSD0iO_y_KaBfouRl3zIUIP91lJR8zHa7-fe6-DVEooOUtxlLG2GPNjZPCo0P_4uy0SocDm3EnN0W7ry3yECqAbkoAbU2tfwk65sqcUu5IJynsJmB3oIHce-uzfL8nx1jgfdwDm0Dz7q-0wP_40I3FsRMAQrii640EUufrdmYgWx_sMvBpp3DAsbSWPEQxqBiD91fjfB6N9oI4sAy-JCyDqzJ48aAUVOTRrojRYwTWzRZuc"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span className="material-icons text-white text-5xl mb-4">vpn_key</span>
              <h3 className="text-white text-lg font-bold uppercase mb-2">Chìa khóa trao tay</h3>
              <p className="text-white text-xs mb-4">
                Khấu trừ 50% phí thiết kế khi thiết kế thi công trọn gói
              </p>
              <a
                className="border border-white text-white px-4 py-1 text-xs hover:bg-white hover:text-black transition"
                href="#"
              >
                Liên hệ ngay
              </a>
            </div>
          </div>

          <div className="relative h-64 overflow-hidden group">
            <img
              alt="Peace of mind promo"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-50"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcFtjWcTfnNiNbMhUK8JNFIPglX4ZRq_bYHBLd17ysgo0NRN0SuWKoDCVxiYwyo5ebVLm79aY3n6GRj3lrHZsZqwN0qYtOHaHBkrHR8iHrnSRa8aLzsdVifkqvkFakTXxl6YnjmuY7cGWMAGvoBu_ICaOSQt_T9-XPtw5Zx831Ee_1MdwHe6_Zr-GZHiElGr98tYFlomQH3GR2xTYHyfCGi6RC6Cn9QU49Jw_-FxFWqk_QC9juEh9RuEXRVWEbxfBudqJZ8DCDB-4"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span className="material-icons text-white text-5xl mb-4">diamond</span>
              <h3 className="text-white text-lg font-bold uppercase mb-2">An tâm trải nghiệm</h3>
              <p className="text-white text-xs mb-4">
                Nam Sơn Design cam kết bảo hành công trình 1 - 3 năm
              </p>
              <a
                className="border border-white text-white px-4 py-1 text-xs hover:bg-white hover:text-black transition"
                href="#"
              >
                Liên hệ ngay
              </a>
            </div>
          </div>

          <div className="relative h-64 overflow-hidden group">
            <img
              alt="Partner benefits promo"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 brightness-50"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_BLZO7QmmLXSEADOVPqXWBcrFHBw7y2uK3l5Dex_haut9XgVC86I_dbH-u8LBrtJTPP1RGFxR833QJ2BBYpB0VOBst3w_jgOqSQzLODr1X3MpDy8e6zme5MyCp6tWqvgBXOoWlNb-CDsIkVlMkusea2bNvF7SgHE8kn6-MNxAA6fDQ6UdEabcj86xtqNzETrCI426dhfDQ-kLJnhrroVgauwp5p24i4jCTy-GHqWjy4-Zy-ZDP6WGc5LSGzsHr5Pe5GhpBl865oE"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
              <span className="material-icons text-white text-5xl mb-4">card_giftcard</span>
              <h3 className="text-white text-lg font-bold uppercase mb-2">Đặc quyền đối tác</h3>
              <p className="text-white text-xs mb-4">
                Mua nội thất từ các thương hiệu lớn với chiết khấu hấp dẫn
              </p>
              <a
                className="border border-white text-white px-4 py-1 text-xs hover:bg-white hover:text-black transition"
                href="#"
              >
                Liên hệ ngay
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Promotions;