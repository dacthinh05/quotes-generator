import { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'en' | 'vi';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      templates: 'Templates',
      community: 'Community',
      profile: 'Profile',
    },
    hero: {
      badge: 'AI-Powered • Free Forever',
      title1: 'Create',
      title2: 'Viral',
      title3: 'Quotes',
      subtitle: 'Generate stunning quote graphics with',
      aiMagic: 'AI magic',
      subtext: 'One-click sharing. Go viral. 🔥',
      startCreating: 'Start Creating',
      seePricing: 'See Pricing',
      templates: 'Templates',
      aiQuotes: 'AI Quotes',
      export: 'Export'
    },
    quote: {
      random: 'Random',
      save: 'Save',
      saved: 'Saved!',
      share: 'Share',
      quoteOfDay: 'Quote of the Day',
      trending: 'Trending',
      trendingToday: 'Trending Today',
      trendingWeek: 'Trending This Week',
    },
    templateLibrary: {
      title: 'Template Library',
      official: 'Official',
      community: 'Community',
      myTemplates: 'My Templates',
      trending: 'Trending',
      mostUsed: 'Most Used',
      newest: 'Newest',
      createNew: 'Create Template',
    },
    createTemplate: {
      title: 'Create Template',
      step1: 'Design',
      step2: 'Publish',
      background: 'Background',
      font: 'Font',
      alignment: 'Alignment',
      preview: 'Preview',
      name: 'Template Name',
      description: 'Description',
      visibility: 'Visibility',
      public: 'Public',
      private: 'Private',
      publish: 'Publish Template',
      publishing: 'Publishing...',
    },
    share: {
      title: 'Share to Social',
      instagram: 'Instagram',
      instagramPost: 'Post',
      instagramStory: 'Story',
      facebook: 'Facebook',
      tiktok: 'TikTok',
      twitter: 'X (Twitter)',
      copyImage: 'Copy Image',
      copyText: 'Copy Text',
      download: 'Download',
      copied: 'Copied!',
    },
    generator: {
      title: 'Quote Generator',
      subtitle: 'Create, customize, and export. It gives main character energy.',
      preview: 'Preview',
      yourQuote: 'Your Quote',
      random: 'Random',
      placeholder: 'Type your fire quote here... 🔥',
      authorPlaceholder: 'Who said it? (or leave empty for mystery vibes)',
      optimal: 'optimal',
      template: 'Template',
      color: 'Color',
      pressKey: 'press 1-8',
      customize: 'Customize',
      fontSize: 'Font Size',
      font: 'Font',
      alignment: 'Alignment',
      exportTitle: 'Export',
      customSize: 'Custom Size',
      width: 'Width',
      height: 'Height',
      exportCustom: 'Export Custom',
      copy: 'Copy',
      copied: 'Copied!',
      share: 'Share',
      format: 'Format'
    },
    ai: {
      title: 'AI Quote Generator',
      pickVibe: 'Pick a vibe ✨',
      quoteStyle: 'Quote style',
      generate: 'Generate AI Quotes',
      generating: 'Generating...',
      autoDesign: 'Auto-Design (AI picks best style)',
      clickToUse: 'Click to use:'
    },
    pricing: {
      title: 'Pricing',
      subtitle: 'Start free, upgrade when ready to go crazy 🚀',
      popular: 'Popular',
      free: 'Free',
      pro: 'Pro',
      forever: 'forever',
      month: 'month',
      getStarted: 'Get Started Free',
      upgrade: 'Upgrade to Pro',
      features: {
        templates: '12 Templates',
        allTemplates: 'All templates',
        colors: 'All colors',
        export1080: '1080px export',
        export4k: '4K export',
        aiGen: 'AI quote generation',
        unlimitedAi: 'Unlimited AI',
        watermark: 'Watermark',
        noWatermark: 'No watermark',
        bulk: 'Bulk generation',
        scheduler: 'Auto-post scheduler'
      }
    },
    roadmap: {
      title: 'Coming Soon',
      subtitle: 'We are cooking. Stay tuned bestie.',
      badge: '🚀 Roadmap',
      animatedExport: 'Animated Export',
      animatedDesc: 'MP4 & GIF exports',
      customFonts: 'Custom Fonts',
      customFontsDesc: 'Upload your own',
      community: 'Community',
      communityDesc: 'Share & discover',
      bulkMode: 'Bulk Mode',
      bulkModeDesc: '50 quotes in 1 min',
      building: 'Building',
      soon: 'Soon',
      planned: 'Planned'
    },
    footer: {
      description: 'Create stunning quote graphics with AI magic and raw brutalism aesthetic. No cap.',
      links: 'Links',
      generator: 'Generator',
      pricing: 'Pricing',
      updates: '🐛 Updates',
      madeWith: 'Made with',
      using: 'using brutalism'
    }
  },
  vi: {
    nav: {
      home: 'Trang chủ',
      templates: 'Mẫu',
      community: 'Cộng đồng',
      profile: 'Hồ sơ',
    },
    hero: {
      badge: 'Tích Hợp AI • Miễn Phí Mãi',
      title1: 'Tạo',
      title2: 'Quote',
      title3: 'Viral',
      subtitle: 'Tạo ảnh quote tuyệt đẹp với',
      aiMagic: 'AI thần kỳ',
      subtext: 'Chia sẻ 1 chạm. Go viral. 🔥',
      startCreating: 'Bắt Đầu Ngay',
      seePricing: 'Xem Bảng Giá',
      templates: 'Mẫu',
      aiQuotes: 'AI Quotes',
      export: 'Xuất File'
    },
    quote: {
      random: 'Ngẫu nhiên',
      save: 'Lưu',
      saved: 'Đã lưu!',
      share: 'Chia sẻ',
      changeTemplate: 'Đổi mẫu',
      quoteOfDay: 'Quote Hôm Nay',
      trending: 'Xu hướng',
      trendingToday: 'Xu hướng hôm nay',
      trendingWeek: 'Xu hướng tuần này',
    },
    templateLibrary: {
      title: 'Thư viện Template',
      official: 'Chính thức',
      community: 'Cộng đồng',
      myTemplates: 'Template của tôi',
      trending: 'Xu hướng',
      mostUsed: 'Dùng nhiều',
      newest: 'Mới nhất',
      createNew: 'Tạo Template',
    },
    createTemplate: {
      title: 'Tạo Template',
      step1: 'Thiết kế',
      step2: 'Xuất bản',
      background: 'Nền',
      font: 'Font',
      alignment: 'Căn lề',
      preview: 'Xem trước',
      name: 'Tên Template',
      description: 'Mô tả',
      visibility: 'Hiển thị',
      public: 'Công khai',
      private: 'Riêng tư',
      publish: 'Xuất bản Template',
      publishing: 'Đang xuất bản...',
    },
    share: {
      title: 'Chia sẻ lên MXH',
      instagram: 'Instagram',
      instagramPost: 'Bài đăng',
      instagramStory: 'Story',
      facebook: 'Facebook',
      tiktok: 'TikTok',
      twitter: 'X (Twitter)',
      copyImage: 'Sao chép ảnh',
      copyText: 'Sao chép text',
      download: 'Tải xuống',
      copied: 'Đã sao chép!',
    },
    generator: {
      title: 'Tạo Quote',
      subtitle: 'Tạo, tùy chỉnh và xuất file. Dễ như ăn kẹo.',
      preview: 'Xem Trước',
      yourQuote: 'Quote Của Bạn',
      random: 'Ngẫu Nhiên',
      placeholder: 'Nhập quote của bạn vào đây... 🔥',
      authorPlaceholder: 'Tác giả (hoặc bỏ trống)',
      optimal: 'tối ưu',
      template: 'Mẫu Thiết Kế',
      color: 'Màu Sắc',
      pressKey: 'nhấn 1-8',
      customize: 'Tùy Chỉnh',
      fontSize: 'Cỡ Chữ',
      font: 'Phông Chữ',
      alignment: 'Căn Lề',
      exportTitle: 'Xuất File',
      customSize: 'Kích Thước Tùy Chọn',
      width: 'Rộng',
      height: 'Cao',
      exportCustom: 'Xuất Tùy Chọn',
      copy: 'Sao Chép',
      copied: 'Đã Sao Chép!',
      share: 'Chia Sẻ',
      format: 'Định Dạng'
    },
    ai: {
      title: 'Tạo Quote Bằng AI',
      pickVibe: 'Chọn tâm trạng ✨',
      quoteStyle: 'Phong cách',
      generate: 'Tạo Quote AI',
      generating: 'Đang tạo...',
      autoDesign: 'Tự Động Thiết Kế (AI chọn mẫu)',
      clickToUse: 'Nhấn để sử dụng:'
    },
    pricing: {
      title: 'Bảng Giá',
      subtitle: 'Miễn phí, nâng cấp khi cần 🚀',
      popular: 'Phổ Biến',
      free: 'Miễn Phí',
      pro: 'Pro',
      forever: 'mãi mãi',
      month: 'tháng',
      getStarted: 'Bắt Đầu Miễn Phí',
      upgrade: 'Nâng Cấp Pro',
      features: {
        templates: '12 Mẫu',
        allTemplates: 'Tất cả mẫu',
        colors: 'Tất cả màu',
        export1080: 'Xuất 1080px',
        export4k: 'Xuất 4K',
        aiGen: 'Tạo quote AI',
        unlimitedAi: 'AI không giới hạn',
        watermark: 'Có watermark',
        noWatermark: 'Không watermark',
        bulk: 'Tạo hàng loạt',
        scheduler: 'Đặt lịch tự động'
      }
    },
    roadmap: {
      title: 'Sắp Ra Mắt',
      subtitle: 'Đang phát triển. Đón chờ nhé.',
      badge: '🚀 Lộ Trình',
      animatedExport: 'Xuất Động',
      animatedDesc: 'MP4 & GIF',
      customFonts: 'Font Tùy Chọn',
      customFontsDesc: 'Tải font riêng',
      community: 'Cộng Đồng',
      communityDesc: 'Chia sẻ & khám phá',
      bulkMode: 'Tạo Hàng Loạt',
      bulkModeDesc: '50 quote/phút',
      building: 'Đang làm',
      soon: 'Sắp có',
      planned: 'Kế hoạch'
    },
    footer: {
      description: 'Tạo ảnh quote tuyệt đẹp với AI và phong cách brutalism.',
      links: 'Liên Kết',
      generator: 'Tạo Quote',
      pricing: 'Bảng Giá',
      updates: '🐛 Cập Nhật',
      madeWith: 'Làm với',
      using: 'phong cách brutalism'
    }
  }
};

interface LanguageContextType {
  lang: Language;
  setLang: (l: Language) => void;
  t: typeof translations.en;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: 'en',
  setLang: () => {},
  t: translations.en
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Language>('en');
  const t = translations[lang];
  
  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
