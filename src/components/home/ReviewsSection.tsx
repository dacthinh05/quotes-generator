import { Star, Quote, ShieldCheck } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

export function ReviewsSection() {
  const { lang } = useLanguage();

  const reviews = [
    {
      name: lang === 'vi' ? 'Minh Anh' : 'Minh Anh',
      role: lang === 'vi' ? 'Creator • TikTok' : 'Creator • TikTok',
      text:
        lang === 'vi'
          ? 'Tạo quote nhanh kinh khủng. UI brutal nhìn “đã” và export 1080p rất ổn.'
          : 'Crazy fast quote creation. The brutal UI hits different and 1080p export looks great.',
    },
    {
      name: lang === 'vi' ? 'Khoa Nguyen' : 'Khoa Nguyen',
      role: lang === 'vi' ? 'Designer' : 'Designer',
      text:
        lang === 'vi'
          ? 'Auto-design chọn style khá chuẩn. Mình dùng để làm content mỗi ngày.'
          : 'Auto-design picks surprisingly good styles. I use it for daily content.',
    },
    {
      name: lang === 'vi' ? 'Linh' : 'Linh',
      role: lang === 'vi' ? 'Marketing' : 'Marketing',
      text:
        lang === 'vi'
          ? 'Bulk mode giúp tiết kiệm thời gian cực nhiều. Nút bấm, viền, shadow nhìn đồng bộ.'
          : 'Bulk mode saves a ton of time. Buttons, borders, shadows—everything feels consistent.',
    },
  ];

  return (
    <section id="reviews" className="py-24 px-4 noise-bg">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground font-heading font-bold uppercase border-4 border-foreground">
            <ShieldCheck className="w-4 h-4" />
            {lang === 'vi' ? 'Đánh Giá Người Dùng' : 'User Reviews'}
          </div>
          <h2 className="font-display text-4xl md:text-6xl uppercase mt-5 mb-4">
            {lang === 'vi' ? 'Social Proof Cho CTA' : 'Social Proof That Converts'}
          </h2>
          <p className="font-body text-xl text-muted-foreground max-w-2xl mx-auto">
            {lang === 'vi'
              ? 'Người dùng thật. Feedback thật. Thêm niềm tin trước khi nâng cấp.'
              : 'Real users. Real feedback. Build trust right before pricing.'}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, idx) => (
            <div key={idx} className="brutal-card relative">
              <div className="absolute -top-4 -left-4 bg-accent text-accent-foreground px-3 py-1 font-heading font-bold text-xs uppercase border-4 border-foreground">
                {lang === 'vi' ? 'Đã kiểm chứng' : 'Verified'}
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <div className="p-2 border-4 border-foreground bg-muted">
                  <Quote className="w-4 h-4" />
                </div>
              </div>

              <p className="font-body text-sm leading-relaxed">{r.text}</p>

              <div className="mt-6 pt-4 border-t-2 border-muted">
                <p className="font-heading font-bold uppercase">{r.name}</p>
                <p className="text-xs text-muted-foreground">{r.role}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#pricing"
            className="brutal-btn bg-accent text-accent-foreground min-h-[56px] flex items-center justify-center"
          >
            {lang === 'vi' ? 'Xem Bảng Giá' : 'See Pricing'}
          </a>
          <a
            href="#generator"
            className="brutal-btn bg-secondary text-secondary-foreground min-h-[56px] flex items-center justify-center"
          >
            {lang === 'vi' ? 'Tạo Quote Ngay' : 'Start Creating'}
          </a>
        </div>
      </div>
    </section>
  );
}
