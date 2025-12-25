import { useState, useRef, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Layout } from '@/components/layout/Layout';
import { useLanguage } from '@/contexts/LanguageContext';
import { Users, Upload, Download, Sparkles, Loader2, RefreshCw, Image as ImageIcon, Heart, MessageCircle, Share2, Repeat2, Bookmark, MoreHorizontal, ThumbsUp, Send, Shuffle, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import { fileFormats, FileFormat } from '@/types/quote';

type MockupTemplate = 'basic' | 'facebook' | 'twitter' | 'threads';

interface FakeComment {
  id: string;
  name: string;
  handle: string;
  text: string;
  likes: number;
  time: string;
  avatar: string;
  customAvatar?: string | null;
}

const avatarOptions = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
];

const defaultComments: FakeComment[] = [
  { id: '1', name: 'Deadline Hunter', handle: '@deadlinehunter', text: 'Tôi trong này và tôi không thích nó 😭💀', likes: 12453, time: '1h', avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcabd36?w=100&h=100&fit=crop&crop=face' },
  { id: '2', name: 'Broke But Fancy', handle: '@brokebutfancy', text: 'Tag người bạn cần thấy cái này NGAY 🤣🤣', likes: 8921, time: '45m', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
  { id: '3', name: 'Office Survivor', handle: '@officesurvivor', text: 'Đây là lý do tôi cần therapy 💀', likes: 5672, time: '30m', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
];

type Celebrity = {
  id: string;
  name: string;
  handle: string;
  role: string;
  verified: boolean;
  followers: string;
  image: string;
  funnyQuote?: string;
};

const celebrities: Celebrity[] = [
  { 
    id: 'elon', 
    name: 'Elon Musk', 
    handle: '@elonmusk',
    role: 'CEO of Everything',
    verified: true,
    followers: '195M',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Elon_Musk_Royal_Society_%28crop2%29.jpg/220px-Elon_Musk_Royal_Society_%28crop2%29.jpg',
    funnyQuote: 'Tôi sẽ biến Twitter thành X vì tôi thích chữ X 😂'
  },
  { 
    id: 'mark', 
    name: 'Mark Zuckerberg', 
    handle: '@zaborang',
    role: 'Metaverse Dreamer',
    verified: true,
    followers: '120M',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/18/Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg/220px-Mark_Zuckerberg_F8_2019_Keynote_%2832830578717%29_%28cropped%29.jpg',
    funnyQuote: 'Tôi là người, tin tôi đi 🤖'
  },
  { 
    id: 'trump', 
    name: 'Donald Trump', 
    handle: '@realdonaldtrump',
    role: 'Make Memes Great Again',
    verified: true,
    followers: '88M',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/56/Donald_Trump_official_portrait.jpg/220px-Donald_Trump_official_portrait.jpg',
    funnyQuote: 'Nó sẽ rất tuyệt vời, tin tôi đi, tuyệt vời nhất! 🇺🇸'
  },
  { 
    id: 'bill', 
    name: 'Bill Gates', 
    handle: '@billgates',
    role: 'Ctrl+Alt+Delete Expert',
    verified: true,
    followers: '65M',
    image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Bill_Gates_2017_%28cropped%29.jpg/220px-Bill_Gates_2017_%28cropped%29.jpg',
    funnyQuote: '640KB RAM là đủ cho mọi người rồi 💻'
  },
  { 
    id: 'jeff', 
    name: 'Jeff Bezos', 
    handle: '@jeffbezos',
    role: 'To The Moon 🚀',
    verified: true,
    followers: '5.2M',
    image: 'https://pbs.twimg.com/profile_images/669103856106668033/UF3cgUk4_400x400.jpg',
    funnyQuote: 'Tôi giàu đến mức không biết tiêu tiền sao cho hết 💰'
  },
  { 
    id: 'steve', 
    name: 'Steve Jobs', 
    handle: '@stevejobs',
    role: 'One More Thing...',
    verified: true,
    followers: 'Legend',
    image: 'https://pbs.twimg.com/profile_images/1489998205236527108/q2REh8nW_400x400.jpg',
    funnyQuote: 'Stay hungry, stay broke vì mua iPhone mới 🍎'
  }
];

// Meme template configurations with specific text fields
type MemeTemplate = {
  id: string;
  name: string;
  image: string;
  category: string;
  textFields: {
    id: string;
    label: string;
    labelVi: string;
    placeholder: string;
    defaultValue: string;
    position?: { top?: string; bottom?: string; left?: string; right?: string };
  }[];
};

const memeCharacters: MemeTemplate[] = [
  {
    id: 'drake',
    name: 'Drake Yes/No',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/027/166/drake.jpg',
    category: 'choice',
    textFields: [
      { id: 'top', label: 'Top (No)', labelVi: 'Trên (Không)', placeholder: 'Option you reject', defaultValue: 'Đi ngủ sớm', position: { top: '20%' } },
      { id: 'bottom', label: 'Bottom (Yes)', labelVi: 'Dưới (Có)', placeholder: 'Option you choose', defaultValue: 'Lướt TikTok đến 3h', position: { bottom: '20%' } }
    ]
  },
  {
    id: 'distracted',
    name: 'Distracted BF',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/023/732/damcoordinate.jpg',
    category: 'relatable',
    textFields: [
      { id: 'boyfriend', label: 'Boyfriend', labelVi: 'Người', placeholder: 'The person', defaultValue: 'Tôi', position: { bottom: '30%', left: '20%' } },
      { id: 'girlfriend', label: 'Girlfriend', labelVi: 'Còn lại', placeholder: 'Current thing', defaultValue: 'Tiết kiệm', position: { bottom: '30%', right: '20%' } },
      { id: 'other', label: 'Other Girl', labelVi: 'Mới', placeholder: 'Tempting thing', defaultValue: 'Shopee Sale', position: { top: '30%', right: '30%' } }
    ]
  },
  {
    id: 'twobuttons',
    name: 'Two Buttons',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/019/571/dailystruggg.jpg',
    category: 'choice',
    textFields: [
      { id: 'button1', label: 'Button 1', labelVi: 'Nút 1', placeholder: 'First choice', defaultValue: 'Đi làm', position: { top: '40%', left: '15%' } },
      { id: 'button2', label: 'Button 2', labelVi: 'Nút 2', placeholder: 'Second choice', defaultValue: 'Ở nhà chill', position: { top: '40%', right: '15%' } }
    ]
  },
  {
    id: 'changemymind',
    name: 'Change My Mind',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/025/155/stock.jpg',
    category: 'opinion',
    textFields: [
      { id: 'statement', label: 'Statement', labelVi: 'Phát biểu', placeholder: 'Your controversial opinion', defaultValue: 'Trà sữa là nhu cầu thiết yếu', position: { top: '50%' } }
    ]
  },
  {
    id: 'disaster',
    name: 'Disaster Girl',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/000/043/disaster-girl.jpg',
    category: 'chaos',
    textFields: [
      { id: 'top', label: 'Top Text', labelVi: 'Text trên', placeholder: 'What happened', defaultValue: 'Khi sếp hỏi ai làm hỏng file', position: { top: '10%' } }
    ]
  },
  {
    id: 'rollsafe',
    name: 'Roll Safe',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/022/138/highresrollsafe.jpg',
    category: 'smart',
    textFields: [
      { id: 'text', label: 'Smart Idea', labelVi: 'Ý tưởng thông minh', placeholder: 'Your genius logic', defaultValue: 'Không thể trễ deadline nếu không nhận việc', position: { top: '15%' } }
    ]
  },
  {
    id: 'surprised',
    name: 'Surprised Pikachu',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/027/475/Screen_Shot_2018-10-25_at_11.02.15_AM.png',
    category: 'reaction',
    textFields: [
      { id: 'text', label: 'Reaction', labelVi: 'Phản ứng', placeholder: 'What surprised you', defaultValue: 'Khi thức khuya rồi sáng mệt', position: { bottom: '15%' } }
    ]
  },
  {
    id: 'stonks',
    name: 'Stonks',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/029/959/Screen_Shot_2019-06-05_at_1.26.32_PM.jpg',
    category: 'money',
    textFields: [
      { id: 'text', label: 'Stonks Action', labelVi: 'Hành động Stonks', placeholder: 'What makes stonks', defaultValue: 'Mua trà sữa giảm giá = Stonks', position: { bottom: '20%' } }
    ]
  },
  {
    id: 'expanding',
    name: 'Expanding Brain',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/021/807/ig9OoyenpxqdCQyABmOQBZDI0duHk2QZZmWg2Hxd4ro.jpg',
    category: 'levels',
    textFields: [
      { id: 'level1', label: 'Level 1 (Small)', labelVi: 'Cấp 1', placeholder: 'Basic idea', defaultValue: 'Đi làm', position: { top: '15%' } },
      { id: 'level2', label: 'Level 2', labelVi: 'Cấp 2', placeholder: 'Better idea', defaultValue: 'WFH', position: { top: '35%' } },
      { id: 'level3', label: 'Level 3', labelVi: 'Cấp 3', placeholder: 'Good idea', defaultValue: 'Nghỉ phép', position: { top: '55%' } },
      { id: 'level4', label: 'Level 4 (Galaxy)', labelVi: 'Cấp 4', placeholder: 'Galaxy brain', defaultValue: 'Nghỉ luôn', position: { top: '75%' } }
    ]
  },
  {
    id: 'thisisfine',
    name: 'This Is Fine',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/018/012/this_is_fine.jpeg',
    category: 'chaos',
    textFields: [
      { id: 'text', label: 'Situation', labelVi: 'Tình huống', placeholder: 'Everything is fine...', defaultValue: 'Deadline ngày mai, vẫn chill', position: { bottom: '20%' } }
    ]
  },
  {
    id: 'sadpablo',
    name: 'Sad Pablo',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/017/966/jordan-crying.jpg',
    category: 'sad',
    textFields: [
      { id: 'text', label: 'Sad Moment', labelVi: 'Khoảnh khắc buồn', placeholder: 'What made you cry', defaultValue: 'Khi check lương cuối tháng', position: { top: '15%' } }
    ]
  },
  {
    id: 'woman_yelling',
    name: 'Woman Yelling Cat',
    image: 'https://i.kym-cdn.com/entries/icons/original/000/030/157/womanyellingcat.jpg',
    category: 'argument',
    textFields: [
      { id: 'woman', label: 'Woman (Left)', labelVi: 'Người trái', placeholder: 'Angry argument', defaultValue: 'Mẹ: Dậy đi làm!', position: { top: '30%', left: '10%' } },
      { id: 'cat', label: 'Cat (Right)', labelVi: 'Mèo phải', placeholder: 'Calm response', defaultValue: 'Tôi: 5 phút nữa', position: { top: '30%', right: '10%' } }
    ]
  }
];

const mockupTemplates: { id: MockupTemplate; name: string; nameVi: string; icon: string }[] = [
  { id: 'basic', name: 'Gradient', nameVi: 'Gradient', icon: '🎨' },
  { id: 'facebook', name: 'Facebook', nameVi: 'Facebook', icon: '📘' },
  { id: 'twitter', name: 'Twitter/X', nameVi: 'Twitter/X', icon: '🐦' },
  { id: 'threads', name: 'Threads', nameVi: 'Threads', icon: '🧵' },
];

// Additional visual styles for the basic card
type CardStyle = 'gradient' | 'neon' | 'minimal' | 'retro';
const cardStyles: { id: CardStyle; name: string; nameVi: string; icon: string }[] = [
  { id: 'gradient', name: 'Gradient', nameVi: 'Gradient', icon: '🎨' },
  { id: 'neon', name: 'Neon Glow', nameVi: 'Neon', icon: '✨' },
  { id: 'minimal', name: 'Minimal', nameVi: 'Tối giản', icon: '⬜' },
  { id: 'retro', name: 'Retro', nameVi: 'Cổ điển', icon: '📜' },
];

const memeCategories = [
  { id: 'work', name: 'Công sở / Deadline', nameEn: 'Work / Deadline', icon: '💼' },
  { id: 'money', name: 'Tiền bạc / Broke', nameEn: 'Money / Broke', icon: '💸' },
  { id: 'relationship', name: 'Mối quan hệ', nameEn: 'Relationships', icon: '💔' },
  { id: 'study', name: 'Học hành / Thi cử', nameEn: 'Study / Exams', icon: '📚' },
  { id: 'life', name: 'Đời sống Gen Z', nameEn: 'Gen Z Life', icon: '🤡' },
  { id: 'expectation', name: 'Kỳ vọng vs Thực tế', nameEn: 'Expectation vs Reality', icon: '😭' },
];

const memeQuotes: Record<string, string[]> = {
  work: [
    'Deadline ngày mai mà hôm nay vẫn đang chill 🫠',
    'Họp xong họp, việc thì ai làm? 💀',
    'Email "urgent" lúc 5h chiều thứ 6 >>> phim kinh dị 😱',
    'Sếp: "Em có rảnh không?" - Câu hỏi không bao giờ có happy ending 🚩',
    'Work-life balance: Work thì có, life thì không thấy đâu 🤡',
    'OT không lương nhưng passion thì dư thừa 🔥💀',
  ],
  money: [
    'Lương chưa về mà Shopee đã gọi tên 💸',
    'Đầu tháng: Sugar daddy. Cuối tháng: Sugar baby 🍬➡️👶',
    'Tiết kiệm là gì? Tôi chỉ biết "thêm vào giỏ hàng" 🛒',
    'Ví tôi và crush tôi có điểm chung: Cả hai đều không có tiền 💔',
    'Lương 10 triệu, flex 100 triệu 📸✨',
    'Broke nhưng vẫn order trà sữa vì self-care quan trọng 🧋',
  ],
  relationship: [
    'Single vì tiêu chuẩn cao, không phải vì ế 💅',
    'Crush nhắn tin: "Ê" - Tôi đã plan cả đám cưới 💒',
    'Yêu xa khó, yêu gần cũng khó, thôi yêu bản thân cho lành 🫶',
    'Ex toxic nhưng chemistry thì 10/10 🧪💀',
    'Friendzone: Nơi tình bạn bắt đầu và tình yêu kết thúc 🪦',
    'Tôi không cần người yêu, tôi cần tiền 💰',
  ],
  study: [
    'Học cả năm không bằng học đêm trước thi 📖🌙',
    'GPA thấp nhưng EQ cao (copium) 🧠',
    'Slide 200 trang, não tôi: "Không, cảm ơn" 🙅',
    'Thi xong: "Dễ quá!" - Điểm ra: 4.0 💀',
    'Thức khuya học bài vs Thức khuya xem TikTok - Guess which one? 📱',
    'Group project = Tôi làm hết, cả nhóm lấy điểm 🎭',
  ],
  life: [
    'Tuổi 25: Vẫn không biết mình muốn gì, nhưng chắc chắn không phải thức dậy sớm 😴',
    'Adulting is just saying "sau này mình sẽ..." mãi mãi 🔄',
    'Năng lượng tôi: 📉 Giá xăng: 📈',
    'Tôi không lười, tôi đang ở chế độ tiết kiệm năng lượng 🔋',
    'Kế hoạch cuối tuần: Nằm nhà. Thực tế: Nằm nhà 🛋️',
    'Sống sao cho đúng? Tôi còn không biết sống sao cho đủ tiền 💸',
  ],
  expectation: [
    'Trong đầu: CEO. Thực tế: Nhân viên OT không lương 🤡',
    'Monday motivation: 💪 Monday reality: 😵',
    'Kế hoạch năm mới vs Tháng 2: 📋➡️🗑️',
    'Ảnh trên CV vs Ảnh thẻ: 👸➡️🥔',
    'Tưởng tượng đi gym vs Thực tế nằm nhà: 🏋️➡️🛋️',
    'Lương gross vs Lương net: 💰➡️🪙',
  ],
};

export default function MockupPage() {
  const { lang } = useLanguage();
  const [searchParams] = useSearchParams();
  const canvasRef = useRef<HTMLDivElement>(null);
  
  const initialTemplate = (searchParams.get('template') as MockupTemplate) || 'basic';
  
  // Local language toggle for meme content
  const [memeLang, setMemeLang] = useState<'vi' | 'en'>('vi');
  const [quote, setQuote] = useState('Lương chưa về mà Shopee đã gọi tên 💸');
  const [mockupTemplate, setMockupTemplate] = useState<MockupTemplate>(initialTemplate);
  const [cardStyle, setCardStyle] = useState<CardStyle>('gradient');
  const [selectedCeleb, setSelectedCeleb] = useState(celebrities[0]);
  const [customImage, setCustomImage] = useState<string | null>(null);
  const [customName, setCustomName] = useState('');
  const [customHandle, setCustomHandle] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [selectedMemeId, setSelectedMemeId] = useState<string | null>(null);
  const [memeFieldValues, setMemeFieldValues] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [fileFormat, setFileFormat] = useState<FileFormat>('png');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  
  // Engagement stats
  const [likes, setLikes] = useState(128453);
  const [comments, setComments] = useState(4521);
  const [shares, setShares] = useState(12847);
  const [retweets, setRetweets] = useState(8934);
  
  // Fake comments
  const [showComments, setShowComments] = useState(false);
  const [fakeComments, setFakeComments] = useState<FakeComment[]>(defaultComments);
  const [isLiked, setIsLiked] = useState(true); // Heart button state
  useEffect(() => {
    const template = searchParams.get('template') as MockupTemplate;
    if (template && mockupTemplates.some(t => t.id === template)) {
      setMockupTemplate(template);
    }
  }, [searchParams]);

  const currentImage = customImage || selectedCeleb.image;
  const currentName = customName || selectedCeleb.name;
  const currentHandle = customHandle || selectedCeleb.handle;
  const currentRole = customRole || selectedCeleb.role;
  const isVerified = !customName && selectedCeleb.verified;

  const selectedMeme = useMemo(
    () => memeCharacters.find((m) => m.id === selectedMemeId) ?? null,
    [selectedMemeId]
  );

  useEffect(() => {
    if (!selectedMeme) return;
    const combined = selectedMeme.textFields
      .map((f) => memeFieldValues[f.id] ?? '')
      .filter(Boolean)
      .join(' / ');
    if (combined) setQuote(combined);
  }, [memeFieldValues, selectedMeme]);

  const setMemeFieldValue = (id: string, value: string) => {
    setMemeFieldValues((prev) => ({ ...prev, [id]: value }));
  };

  const MemeTextOverlay = ({
    textClassName,
    strokeColor,
  }: {
    textClassName: string;
    strokeColor: string;
  }) => {
    if (!customImage || !selectedMeme) return null;

    return (
      <div className="absolute inset-0 pointer-events-none">
        {selectedMeme.textFields.map((field) => {
          const value = memeFieldValues[field.id] ?? '';
          if (!value) return null;

          const pos = field.position ?? {};

          const left = pos.left ?? (pos.right ? undefined : '50%');
          const top = pos.top ?? (pos.bottom ? undefined : '50%');

          const translateX = pos.left ? '-50%' : pos.right ? '50%' : '-50%';
          const translateY = pos.top ? '-50%' : pos.bottom ? '50%' : '-50%';

          return (
            <div
              key={field.id}
              className={`absolute px-2 whitespace-pre-wrap break-words ${textClassName}`}
              style={{
                top,
                bottom: pos.bottom,
                left,
                right: pos.right,
                transform: `translate(${translateX}, ${translateY})`,
                maxWidth: '90%',
              }}
            >
              <span
                style={{
                  WebkitTextStroke: `2px ${strokeColor}`,
                  textShadow: '0 4px 12px rgba(0,0,0,0.65)',
                }}
              >
                {value}
              </span>
            </div>
          );
        })}
      </div>
    );
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toString();
  };

  const randomEngagement = () => {
    setLikes(Math.floor(Math.random() * 500000) + 10000);
    setComments(Math.floor(Math.random() * 20000) + 500);
    setShares(Math.floor(Math.random() * 50000) + 1000);
    setRetweets(Math.floor(Math.random() * 30000) + 500);
    
    // Also randomize comment likes
    setFakeComments(prev => prev.map(c => ({
      ...c,
      likes: Math.floor(Math.random() * 5000) + 100
    })));
    
    toast.success('🎲 Random engagement generated!');
  };

  const updateCommentText = (id: string, text: string) => {
    setFakeComments(prev => prev.map(c => c.id === id ? { ...c, text } : c));
  };

  const updateCommentLikes = (id: string, likes: number) => {
    setFakeComments(prev => prev.map(c => c.id === id ? { ...c, likes } : c));
  };

  const updateCommentAvatar = (id: string, avatar: string) => {
    setFakeComments(prev => prev.map(c => c.id === id ? { ...c, avatar, customAvatar: null } : c));
  };

  const handleCommentAvatarUpload = (id: string, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setFakeComments(prev => prev.map(c => c.id === id ? { ...c, customAvatar: ev.target?.result as string } : c));
        toast.success('Avatar uploaded!');
      };
      reader.readAsDataURL(file);
    }
  };

  const updateCommentName = (id: string, name: string) => {
    setFakeComments(prev => prev.map(c => c.id === id ? { ...c, name } : c));
  };

  const addComment = () => {
    const newComment: FakeComment = {
      id: Date.now().toString(),
      name: 'New User',
      handle: '@newuser',
      text: 'Great post!',
      likes: Math.floor(Math.random() * 1000) + 50,
      time: 'now',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=face'
    };
    setFakeComments(prev => [...prev, newComment]);
  };

  const removeComment = (id: string) => {
    setFakeComments(prev => prev.filter(c => c.id !== id));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setCustomImage(ev.target?.result as string);
        setSelectedMemeId(null);
        setMemeFieldValues({});
        toast.success('Image uploaded!');
      };
      reader.readAsDataURL(file);
    }
  };

  const generateAIMockup = async () => {
    // AI image generation requires paid API - show info message
    toast.info('🎨 AI Mockup đang được phát triển! Hãy dùng template có sẵn.');
    return;
  };

  const handleExport = async () => {
    const targetElement = generatedImage 
      ? document.getElementById('ai-mockup-preview') 
      : canvasRef.current;
    
    if (!targetElement) return;
    
    setExporting(true);
    try {
      const format = fileFormats.find(f => f.id === fileFormat) || fileFormats[0];
      const canvas = await html2canvas(targetElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });
      
      const link = document.createElement('a');
      link.download = `mockup-${mockupTemplate}-${Date.now()}.${format.id}`;
      link.href = canvas.toDataURL(format.mime, format.quality);
      link.click();
      toast.success('📥 Exported!');
    } catch (err) {
      console.error('Export failed:', err);
      toast.error('Export failed');
    }
    setExporting(false);
  };

  // Comments Section Component
  const CommentsSection = ({ platform }: { platform: 'facebook' | 'twitter' | 'threads' }) => {
    if (!showComments || fakeComments.length === 0) return null;
    
    const bgColor = platform === 'facebook' ? 'bg-white' : 'bg-black';
    const textColor = platform === 'facebook' ? 'text-gray-900' : 'text-white';
    const subTextColor = platform === 'facebook' ? 'text-gray-500' : 'text-gray-500';
    const borderColor = platform === 'facebook' ? 'border-gray-200' : 'border-gray-800';
    
    return (
      <div className={`${bgColor} ${borderColor} border-t`}>
        {fakeComments.map((comment) => (
          <div key={comment.id} className={`px-4 py-3 flex gap-3 ${borderColor} border-b last:border-b-0`}>
            <img src={comment.customAvatar || comment.avatar} alt={comment.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" crossOrigin="anonymous" />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className={`font-semibold text-sm ${textColor}`}>{comment.name}</span>
                <span className={`text-xs ${subTextColor}`}>{comment.time}</span>
              </div>
              <p className={`text-sm ${textColor} mt-0.5`}>{comment.text}</p>
              <div className={`flex items-center gap-3 mt-1 text-xs ${subTextColor}`}>
                <span className="flex items-center gap-1">
                  <Heart className="w-3 h-3" />
                  {formatNumber(comment.likes)}
                </span>
                <span>Reply</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Facebook Post Template
  const FacebookPost = () => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <div className="p-4 flex items-center gap-3">
        <img src={currentImage} alt={currentName} className="w-12 h-12 rounded-full object-cover" crossOrigin="anonymous" />
        <div className="flex-1">
          <div className="flex items-center gap-1">
            <span className="font-semibold text-gray-900">{currentName}</span>
            {isVerified && <span className="text-blue-500">✓</span>}
          </div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <span>2h</span>
            <span>·</span>
            <span>🌐</span>
          </div>
        </div>
        <MoreHorizontal className="w-6 h-6 text-gray-500" />
      </div>
      
      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-gray-900 text-base leading-relaxed">{quote}</p>
      </div>
      
      {/* Engagement Stats */}
      <div className="px-4 py-2 flex items-center justify-between text-gray-500 text-sm border-y border-gray-200">
        <div className="flex items-center gap-1">
          <span className="flex -space-x-1">
            <span className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs">👍</span>
            <span className="w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-xs">❤️</span>
          </span>
          <span>{formatNumber(likes)}</span>
        </div>
        <div className="flex gap-4">
          <span>{formatNumber(comments)} comments</span>
          <span>{formatNumber(shares)} shares</span>
        </div>
      </div>
      
      {/* Action Buttons */}
      <div className="px-2 py-1 flex justify-around">
        <button className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg ${isLiked ? 'text-blue-600' : 'text-gray-600 hover:bg-gray-100'}`}>
          <ThumbsUp className={`w-5 h-5 ${isLiked ? 'fill-blue-600' : ''}`} />
          <span className="font-medium">Like</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          <MessageCircle className="w-5 h-5" />
          <span className="font-medium">Comment</span>
        </button>
        <button className="flex-1 flex items-center justify-center gap-2 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
          <Share2 className="w-5 h-5" />
          <span className="font-medium">Share</span>
        </button>
      </div>
      
      {/* Comments */}
      <CommentsSection platform="facebook" />
      
      {/* Watermark */}
      <div className="text-center text-xs text-gray-300 py-1">QuoteCraft</div>
    </div>
  );

  // Twitter/X Post Template
  const TwitterPost = () => (
    <div className="bg-black text-white rounded-2xl overflow-hidden" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <div className="p-4 flex items-start gap-3">
        <img src={currentImage} alt={currentName} className="w-12 h-12 rounded-full object-cover" crossOrigin="anonymous" />
        <div className="flex-1">
          <div className="flex items-center gap-1">
            <span className="font-bold text-white">{currentName}</span>
            {isVerified && <span className="text-blue-400">✓</span>}
          </div>
          <div className="text-gray-500 text-sm">{currentHandle}</div>
        </div>
        <div className="text-2xl font-bold text-white">𝕏</div>
      </div>
      
      {/* Content */}
      <div className="px-4 pb-3">
        <p className="text-white text-xl leading-relaxed">{quote}</p>
      </div>
      
      {/* Time */}
      <div className="px-4 py-3 text-gray-500 text-sm border-b border-gray-800">
        10:30 AM · Dec 24, 2024 · <span className="text-white">2.1M</span> Views
      </div>
      
      {/* Engagement Stats */}
      <div className="px-4 py-3 flex gap-6 text-sm border-b border-gray-800">
        <span><span className="text-white font-bold">{formatNumber(retweets)}</span> <span className="text-gray-500">Reposts</span></span>
        <span><span className="text-white font-bold">{formatNumber(comments)}</span> <span className="text-gray-500">Quotes</span></span>
        <span><span className="text-white font-bold">{formatNumber(likes)}</span> <span className="text-gray-500">Likes</span></span>
        <span><span className="text-white font-bold">{formatNumber(shares)}</span> <span className="text-gray-500">Bookmarks</span></span>
      </div>
      
      {/* Action Buttons */}
      <div className="px-4 py-3 flex justify-around text-gray-500">
        <MessageCircle className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
        <Repeat2 className="w-5 h-5 hover:text-green-400 cursor-pointer" />
        <Heart className={`w-5 h-5 cursor-pointer ${isLiked ? 'text-pink-500 fill-pink-500' : 'hover:text-pink-500'}`} />
        <Bookmark className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
        <Share2 className="w-5 h-5 hover:text-blue-400 cursor-pointer" />
      </div>
      
      {/* Comments */}
      <CommentsSection platform="twitter" />
      
      {/* Watermark */}
      <div className="text-center text-xs text-gray-700 py-1">QuoteCraft</div>
    </div>
  );

  // Threads Post Template
  const ThreadsPost = () => (
    <div className="bg-black text-white rounded-2xl overflow-hidden" style={{ fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      {/* Header */}
      <div className="p-4 flex items-start gap-3">
        <div className="relative">
          <img src={currentImage} alt={currentName} className="w-12 h-12 rounded-full object-cover border-2 border-gray-700" crossOrigin="anonymous" />
          <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-black rounded-full flex items-center justify-center">
            <span className="text-xs">🧵</span>
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-1">
            <span className="font-bold text-white">{currentName}</span>
            {isVerified && <span className="text-blue-400">✓</span>}
            <span className="text-gray-500 text-sm">· 2h</span>
          </div>
        </div>
        <MoreHorizontal className="w-6 h-6 text-gray-500" />
      </div>
      
      {/* Content */}
      <div className="px-4 pb-4">
        <p className="text-white text-base leading-relaxed">{quote}</p>
      </div>
      
      {/* Engagement */}
      <div className="px-4 pb-3 flex items-center gap-4 text-gray-500 text-sm">
        <span>{formatNumber(comments)} replies</span>
        <span>·</span>
        <span>{formatNumber(likes)} likes</span>
      </div>
      
      {/* Action Buttons */}
      <div className="px-4 py-3 flex justify-between border-t border-gray-800">
        <Heart className={`w-6 h-6 cursor-pointer ${isLiked ? 'text-red-500 fill-red-500' : 'text-gray-500 hover:text-red-500'}`} />
        <MessageCircle className="w-6 h-6 text-gray-500 hover:text-white cursor-pointer" />
        <Repeat2 className="w-6 h-6 text-gray-500 hover:text-green-400 cursor-pointer" />
        <Send className="w-6 h-6 text-gray-500 hover:text-white cursor-pointer" />
      </div>
      
      {/* Comments */}
      <CommentsSection platform="threads" />
      
      {/* Watermark */}
      <div className="text-center text-xs text-gray-700 py-1">QuoteCraft</div>
    </div>
  );

  // Basic Quote Template - Meme Style with Image Background
  const BasicQuote = () => (
    <div className="relative w-full aspect-square overflow-hidden bg-white">
      {/* Background Image if using meme template */}
      {customImage && (
        <div className="absolute inset-0">
          <img 
            src={customImage} 
            alt="Meme background"
            className="w-full h-full object-cover"
            crossOrigin="anonymous"
          />
          {/* Dark overlay for text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>
      )}

      <MemeTextOverlay
        textClassName="font-heading font-black uppercase text-white text-2xl md:text-3xl leading-tight text-center"
        strokeColor="#000000"
      />
      
      {/* Gradient background if no custom image */}
      {!customImage && (
        <>
          <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-700" />
          <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/10 rounded-full translate-x-1/4 translate-y-1/4" />
          <div className="absolute top-1/2 right-0 w-24 h-24 bg-yellow-400/20 rounded-full translate-x-1/2" />
        </>
      )}
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
        {!customImage && (
          <div className="w-20 h-20 md:w-28 md:h-28 rounded-full overflow-hidden border-4 border-white/30 mb-5 shadow-2xl ring-4 ring-white/10">
            <img src={currentImage} alt={currentName} className="w-full h-full object-cover" crossOrigin="anonymous" />
          </div>
        )}
        
        <div className="text-center max-w-lg px-4">
          {!customImage || !selectedMeme ? (
            <p className="font-heading text-white text-2xl md:text-3xl leading-tight mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] font-bold">
              {quote || 'Your meme text here...'}
            </p>
          ) : null}
          {!customImage && (
            <div className="space-y-1">
              <p className="font-body font-bold text-white text-sm md:text-base uppercase tracking-wider drop-shadow">
                {currentName}
              </p>
              <p className="font-body text-white/70 text-xs md:text-sm">
                {currentRole}
              </p>
            </div>
          )}
        </div>
      </div>
      
      <div className="absolute bottom-3 right-3 font-body text-[10px] opacity-40 uppercase tracking-wider text-white drop-shadow">
        @meme.vn
      </div>
    </div>
  );

  // Neon Glow Style
  const NeonQuote = () => (
    <div className="relative w-full aspect-square overflow-hidden bg-black">
      {customImage && (
        <div className="absolute inset-0">
          <img src={customImage} alt="Meme" className="w-full h-full object-cover" crossOrigin="anonymous" />
          <div className="absolute inset-0 bg-black/60" />
        </div>
      )}

      <MemeTextOverlay
        textClassName="font-heading font-black uppercase text-white text-2xl md:text-3xl leading-tight text-center"
        strokeColor="#000000"
      />
      
      {!customImage && (
        <>
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '30px 30px'
          }} />
          <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-cyan-500/30 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-pink-500/30 rounded-full blur-3xl" />
        </>
      )}
      
      <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
        {!customImage && (
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-cyan-400 mb-5 shadow-[0_0_30px_rgba(0,255,255,0.5)]">
            <img src={currentImage} alt={currentName} className="w-full h-full object-cover" crossOrigin="anonymous" />
          </div>
        )}
        
        <div className="text-center max-w-lg px-4">
          {!customImage || !selectedMeme ? (
            <p className="font-heading text-white text-2xl md:text-3xl leading-tight mb-5 font-bold" style={{textShadow: '0 0 20px rgba(0,255,255,0.8), 0 0 40px rgba(255,0,255,0.5)'}}>
              {quote || 'Your meme text here...'}
            </p>
          ) : null}
          {!customImage && (
            <p className="font-body font-bold text-cyan-400 text-sm uppercase tracking-widest" style={{textShadow: '0 0 10px rgba(0,255,255,0.8)'}}>
              {currentName}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  // Minimalist White Style
  const MinimalQuote = () => (
    <div className="relative w-full aspect-square overflow-hidden bg-white">
      {customImage && (
        <div className="absolute inset-0">
          <img src={customImage} alt="Meme" className="w-full h-full object-cover" crossOrigin="anonymous" />
          <div className="absolute inset-0 bg-white/70" />
        </div>
      )}

      <MemeTextOverlay
        textClassName="font-heading font-black uppercase text-gray-900 text-2xl md:text-3xl leading-tight text-center"
        strokeColor="#ffffff"
      />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center p-10">
        {!customImage && (
          <div className="w-16 h-16 rounded-full overflow-hidden mb-6 grayscale">
            <img src={currentImage} alt={currentName} className="w-full h-full object-cover" crossOrigin="anonymous" />
          </div>
        )}
        
        <div className="text-center max-w-lg px-4">
          {!customImage || !selectedMeme ? (
            <p className="font-body text-gray-900 text-xl md:text-2xl leading-relaxed mb-6 font-bold">
              {quote || 'Your meme text here...'}
            </p>
          ) : null}
          {!customImage && (
            <>
              <div className="w-12 h-0.5 bg-gray-900 mx-auto mb-4" />
              <p className="font-body text-gray-600 text-xs uppercase tracking-[0.3em]">
                {currentName}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );

  // Retro/Vintage Style
  const RetroQuote = () => (
    <div className="relative w-full aspect-square overflow-hidden bg-amber-50">
      {customImage && (
        <div className="absolute inset-0">
          <img src={customImage} alt="Meme" className="w-full h-full object-cover sepia" crossOrigin="anonymous" />
          <div className="absolute inset-0 bg-amber-50/60" />
        </div>
      )}

      <MemeTextOverlay
        textClassName="font-heading font-black uppercase text-amber-900 text-2xl md:text-3xl leading-tight text-center"
        strokeColor="#ffffff"
      />
      
      {!customImage && (
        <div className="absolute inset-0 opacity-30" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\'/%3E%3C/svg%3E")'
        }} />
      )}
      
      <div className="absolute inset-4 border-4 border-amber-900/30" />
      <div className="absolute inset-6 border border-amber-900/20" />
      
      <div className="absolute inset-0 flex flex-col items-center justify-center p-12">
        {!customImage && (
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-amber-900/40 mb-5 sepia">
            <img src={currentImage} alt={currentName} className="w-full h-full object-cover" crossOrigin="anonymous" />
          </div>
        )}
        
        <div className="text-center max-w-lg px-4">
          {!customImage || !selectedMeme ? (
            <p className="font-serif text-amber-900 text-xl md:text-2xl leading-relaxed mb-5 font-bold">
              {quote || 'Your meme text here...'}
            </p>
          ) : null}
          {!customImage && (
            <p className="font-serif text-amber-800 text-sm tracking-wide">
              — {currentName}
            </p>
          )}
        </div>
      </div>
    </div>
  );

  const renderMockup = () => {
    switch (mockupTemplate) {
      case 'facebook': return <FacebookPost />;
      case 'twitter': return <TwitterPost />;
      case 'threads': return <ThreadsPost />;
      default:
        switch (cardStyle) {
          case 'neon': return <NeonQuote />;
          case 'minimal': return <MinimalQuote />;
          case 'retro': return <RetroQuote />;
          default: return <BasicQuote />;
        }
    }
  };

  return (
    <Layout>
      <div className="min-h-screen py-8 px-4 noise-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="font-display text-3xl md:text-5xl uppercase mb-2">
              {lang === 'vi' ? '🔥 Meme Generator' : '🔥 Meme Generator'}
            </h1>
            <p className="font-body text-lg text-muted-foreground">
              {lang === 'vi' ? 'Tạo meme viral, relatable, phù hợp in merch' : 'Create viral, relatable memes for merch'}
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Preview */}
            <div className="order-2 lg:order-1">
              <div className="sticky top-20 brutal-card p-4 space-y-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider">Preview</h3>
                
                {generatedImage ? (
                  <div id="ai-mockup-preview" className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/10">
                    <img src={generatedImage} alt="AI Generated Mockup" className="w-full" />
                  </div>
                ) : (
                  <div ref={canvasRef} className="rounded-xl overflow-hidden shadow-2xl ring-1 ring-black/10">
                    {renderMockup()}
                  </div>
                )}

                {/* Export */}
                <div className="flex gap-2">
                  <select 
                    value={fileFormat}
                    onChange={(e) => setFileFormat(e.target.value as FileFormat)}
                    className="brutal-input text-sm"
                  >
                    {fileFormats.map(f => (
                      <option key={f.id} value={f.id}>{f.name}</option>
                    ))}
                  </select>
                  <button 
                    onClick={handleExport}
                    disabled={exporting}
                    className="flex-1 brutal-btn bg-accent text-accent-foreground flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    {exporting ? 'Exporting...' : 'Export'}
                  </button>
                </div>

                {generatedImage && (
                  <button 
                    onClick={() => setGeneratedImage(null)}
                    className="w-full brutal-btn flex items-center justify-center gap-2"
                  >
                    <RefreshCw className="w-4 h-4" />
                    {lang === 'vi' ? 'Quay lại mockup thường' : 'Back to standard mockup'}
                  </button>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="order-1 lg:order-2 space-y-6">
              {/* Language Toggle */}
              <div className="brutal-card space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-sm uppercase tracking-wider">
                    🌐 {lang === 'vi' ? 'Ngôn ngữ Meme' : 'Meme Language'}
                  </h3>
                  <div className="flex gap-1 border-2 border-foreground">
                    <button
                      onClick={() => setMemeLang('vi')}
                      className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                        memeLang === 'vi' ? 'bg-foreground text-background' : 'bg-background hover:bg-muted'
                      }`}
                    >
                      🇻🇳 VI
                    </button>
                    <button
                      onClick={() => setMemeLang('en')}
                      className={`px-3 py-1.5 text-xs font-bold transition-colors ${
                        memeLang === 'en' ? 'bg-foreground text-background' : 'bg-background hover:bg-muted'
                      }`}
                    >
                      🇺🇸 EN
                    </button>
                  </div>
                </div>
              </div>

              {/* Meme Text Fields Editor */}
              {selectedMeme && (
                <div className="brutal-card space-y-4">
                  <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                    {lang === 'vi' ? 'Chỉnh Text Theo Meme' : 'Edit Meme Text Fields'}
                  </h3>
                  <div className="space-y-3">
                    {selectedMeme.textFields.map((field) => (
                      <div key={field.id} className="space-y-1">
                        <div className="text-xs font-bold uppercase text-muted-foreground">
                          {lang === 'vi' ? field.labelVi : field.label}
                        </div>
                        <input
                          value={memeFieldValues[field.id] ?? ''}
                          onChange={(e) => setMemeFieldValue(field.id, e.target.value)}
                          placeholder={field.placeholder}
                          className="brutal-input w-full font-body"
                          maxLength={120}
                        />
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      const defaults = Object.fromEntries(selectedMeme.textFields.map((f) => [f.id, f.defaultValue]));
                      setMemeFieldValues(defaults);
                      toast.success(lang === 'vi' ? '🔁 Reset text theo mẫu' : '🔁 Reset to defaults');
                    }}
                    className="w-full brutal-btn bg-muted text-muted-foreground"
                  >
                    {lang === 'vi' ? 'Reset về text mẫu' : 'Reset to default text'}
                  </button>
                </div>
              )}

              {/* Template Selection */}
              <div className="brutal-card space-y-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                  {lang === 'vi' ? 'Chọn Platform' : 'Select Platform'}
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {mockupTemplates.map(tmpl => (
                    <button
                      key={tmpl.id}
                      onClick={() => setMockupTemplate(tmpl.id)}
                      className={`brutal-btn py-3 px-3 flex items-center gap-2 ${
                        mockupTemplate === tmpl.id 
                          ? 'bg-accent text-accent-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <span className="text-xl">{tmpl.icon}</span>
                      <span className="font-bold text-sm">{lang === 'vi' ? tmpl.nameVi : tmpl.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Card Style Selection - only show for basic template */}
              {mockupTemplate === 'basic' && (
                <div className="brutal-card space-y-4">
                  <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                    {lang === 'vi' ? 'Chọn Style' : 'Select Style'}
                  </h3>
                  <div className="grid grid-cols-4 gap-2">
                    {cardStyles.map(style => (
                      <button
                        key={style.id}
                        onClick={() => setCardStyle(style.id)}
                        className={`brutal-btn py-2 px-2 flex flex-col items-center gap-1 ${
                          cardStyle === style.id 
                            ? 'bg-accent text-accent-foreground' 
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        <span className="text-lg">{style.icon}</span>
                        <span className="font-bold text-[10px]">{lang === 'vi' ? style.nameVi : style.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Meme Category Selection */}
              <div className="brutal-card space-y-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
                  🔥 {lang === 'vi' ? 'Chọn Thể Loại Meme' : 'Select Meme Category'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {memeCategories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        const quotes = memeQuotes[cat.id];
                        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
                        setQuote(randomQuote);
                        toast.success(`🎲 Random ${cat.icon} meme!`);
                      }}
                      className="brutal-btn py-3 px-2 flex items-center gap-2 bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                    >
                      <span className="text-xl">{cat.icon}</span>
                      <span className="font-bold text-xs">{lang === 'vi' ? cat.name : cat.nameEn}</span>
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => {
                    const allCategories = Object.keys(memeQuotes);
                    const randomCat = allCategories[Math.floor(Math.random() * allCategories.length)];
                    const quotes = memeQuotes[randomCat];
                    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
                    setQuote(randomQuote);
                    toast.success('🎰 Random meme generated!');
                  }}
                  className="w-full brutal-btn bg-accent text-accent-foreground flex items-center justify-center gap-2 py-3"
                >
                  <Shuffle className="w-4 h-4" />
                  {lang === 'vi' ? 'Random Meme Bất Kỳ' : 'Random Any Meme'}
                </button>
              </div>

              {/* Quote Input */}
              <div className="brutal-card space-y-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                  {lang === 'vi' ? 'Nhập Meme Text' : 'Enter Meme Text'}
                </h3>
                <textarea 
                  value={quote}
                  onChange={(e) => {
                    if (selectedMeme) return;
                    setQuote(e.target.value);
                  }}
                  placeholder={lang === 'vi' ? 'Nhập quote của bạn...' : 'Enter your quote...'}
                  className="brutal-input w-full h-32 resize-none font-body text-lg"
                  maxLength={500}
                  readOnly={!!selectedMeme}
                />
                {selectedMeme && (
                  <div className="text-xs text-muted-foreground">
                    {lang === 'vi'
                      ? 'Bạn đang dùng meme template. Hãy chỉnh text ở mục "Chỉnh Text Theo Meme" để đúng layout.'
                      : 'You are using a meme template. Edit text in "Edit Meme Text Fields" to match the layout.'}
                  </div>
                )}
              </div>

              {/* Celebrity Selection */}
              <div className="brutal-card space-y-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  {lang === 'vi' ? 'Chọn Nhân Vật' : 'Select Character'}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {celebrities.map(celeb => (
                    <button 
                      key={celeb.id}
                      onClick={() => {
                        setSelectedCeleb(celeb);
                        setCustomImage(null);
                        setSelectedMemeId(null);
                        setMemeFieldValues({});
                        setCustomName('');
                        setCustomHandle('');
                        setCustomRole('');
                        if (celeb.funnyQuote) setQuote(celeb.funnyQuote);
                      }}
                      className={`brutal-btn p-3 flex flex-col items-center gap-2 ${
                        selectedCeleb.id === celeb.id && !customImage 
                          ? 'bg-accent text-accent-foreground' 
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      <img 
                        src={celeb.image} 
                        alt={celeb.name}
                        className="w-12 h-12 rounded-full object-cover border-2 border-current"
                      />
                      <div className="text-center">
                        <div className="text-xs font-bold truncate w-full">{celeb.name}</div>
                        <div className="text-[10px] opacity-70">{celeb.followers}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Meme Characters */}
              <div className="brutal-card space-y-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
                  🐸 {lang === 'vi' ? 'Meme Templates' : 'Meme Templates'}
                </h3>
                <div className="text-xs text-muted-foreground mb-2">
                  {lang === 'vi' ? 'Click vào meme để load ảnh và text mẫu' : 'Click on a meme to load image and sample text'}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                  {memeCharacters.map(meme => (
                    <button 
                      key={meme.id}
                      onClick={() => {
                        setCustomImage(meme.image);
                        setCustomName(meme.name);
                        setCustomHandle(`@${meme.id}`);
                        setCustomRole(meme.category);
                        setSelectedMemeId(meme.id);
                        const defaults = Object.fromEntries(meme.textFields.map((f) => [f.id, f.defaultValue]));
                        setMemeFieldValues(defaults);
                        const defaultText = meme.textFields.map(f => f.defaultValue).join(' / ');
                        setQuote(defaultText);
                        toast.success(`🔥 ${meme.name} loaded! Edit text fields below.`);
                      }}
                      className="brutal-btn p-3 flex flex-col items-center gap-2 bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-all hover:scale-105"
                    >
                      <div className="w-full aspect-square rounded overflow-hidden border-2 border-current bg-white">
                        <img 
                          src={meme.image} 
                          alt={meme.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(meme.name)}&size=200&background=random`;
                          }}
                        />
                      </div>
                      <div className="text-[10px] font-bold truncate w-full text-center leading-tight">{meme.name}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Custom Character */}
              <div className="brutal-card space-y-4">
                <h3 className="font-heading font-bold text-lg uppercase tracking-wider flex items-center gap-2">
                  <Upload className="w-5 h-5" />
                  {lang === 'vi' ? 'Tự Nhập Nhân Vật' : 'Custom Character'}
                </h3>
                
                <label className="block w-full brutal-btn py-6 cursor-pointer text-center border-dashed">
                  <input 
                    type="file" 
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <ImageIcon className="w-6 h-6 mx-auto mb-2 opacity-50" />
                  <span className="text-sm opacity-70">
                    {lang === 'vi' ? 'Click để upload ảnh' : 'Click to upload image'}
                  </span>
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={lang === 'vi' ? 'Tên...' : 'Name...'}
                    className="brutal-input w-full text-sm"
                  />
                  <input 
                    type="text"
                    value={customHandle}
                    onChange={(e) => setCustomHandle(e.target.value)}
                    placeholder="@username"
                    className="brutal-input w-full text-sm"
                  />
                </div>
                <input 
                  type="text"
                  value={customRole}
                  onChange={(e) => setCustomRole(e.target.value)}
                  placeholder={lang === 'vi' ? 'Vai trò/Chức danh...' : 'Role/Title...'}
                  className="brutal-input w-full text-sm"
                />
              </div>

              {/* Engagement Stats */}
              <div className="brutal-card space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                    {lang === 'vi' ? 'Tương Tác' : 'Engagement Stats'}
                  </h3>
                  <button 
                    onClick={randomEngagement}
                    className="brutal-btn py-1 px-3 text-xs flex items-center gap-1 bg-accent text-accent-foreground"
                  >
                    <Shuffle className="w-3 h-3" />
                    Random
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1">
                      <Heart className="w-3 h-3 inline mr-1" />
                      {lang === 'vi' ? 'Lượt thích' : 'Likes'}
                    </label>
                    <input 
                      type="number"
                      value={likes}
                      onChange={(e) => setLikes(Number(e.target.value))}
                      className="brutal-input w-full text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1">
                      <MessageCircle className="w-3 h-3 inline mr-1" />
                      {lang === 'vi' ? 'Bình luận' : 'Comments'}
                    </label>
                    <input 
                      type="number"
                      value={comments}
                      onChange={(e) => setComments(Number(e.target.value))}
                      className="brutal-input w-full text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1">
                      <Share2 className="w-3 h-3 inline mr-1" />
                      {lang === 'vi' ? 'Chia sẻ' : 'Shares'}
                    </label>
                    <input 
                      type="number"
                      value={shares}
                      onChange={(e) => setShares(Number(e.target.value))}
                      className="brutal-input w-full text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-muted-foreground block mb-1">
                      <Repeat2 className="w-3 h-3 inline mr-1" />
                      Retweets
                    </label>
                    <input 
                      type="number"
                      value={retweets}
                      onChange={(e) => setRetweets(Number(e.target.value))}
                      className="brutal-input w-full text-sm"
                    />
                  </div>
                </div>
                
                {/* Like Button Toggle */}
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-muted">
                  <span className="text-sm text-muted-foreground flex items-center gap-2">
                    <Heart className={`w-4 h-4 ${isLiked ? 'text-red-500 fill-red-500' : ''}`} />
                    {lang === 'vi' ? 'Đã Like (hiện nút sáng)' : 'Liked (show lit button)'}
                  </span>
                  <button 
                    onClick={() => setIsLiked(!isLiked)}
                    className={`brutal-btn py-1 px-3 text-xs ${isLiked ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
                  >
                    {isLiked ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              {/* Fake Comments */}
              {mockupTemplate !== 'basic' && (
                <div className="brutal-card space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                      {lang === 'vi' ? 'Bình Luận Ảo' : 'Fake Comments'}
                    </h3>
                    <button 
                      onClick={() => setShowComments(!showComments)}
                      className={`brutal-btn py-1 px-3 text-xs ${showComments ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}
                    >
                      {showComments ? 'ON' : 'OFF'}
                    </button>
                  </div>
                  
                  {showComments && (
                    <div className="space-y-3">
                      {fakeComments.map((comment, idx) => (
                        <div key={comment.id} className="p-3 border-2 border-muted space-y-2">
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-muted-foreground">Comment {idx + 1}</span>
                            <button 
                              onClick={() => removeComment(comment.id)}
                              className="text-destructive hover:bg-destructive/10 p-1 rounded"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          </div>
                          {/* Avatar Selection */}
                          <div className="space-y-1">
                            <span className="text-xs text-muted-foreground">{lang === 'vi' ? 'Avatar:' : 'Avatar:'}</span>
                            <div className="flex flex-wrap gap-1">
                              {avatarOptions.slice(0, 4).map((av, i) => (
                                <button
                                  key={i}
                                  onClick={() => updateCommentAvatar(comment.id, av)}
                                  className={`w-7 h-7 rounded-full overflow-hidden border-2 ${(comment.customAvatar ? '' : comment.avatar) === av ? 'border-accent' : 'border-transparent'}`}
                                >
                                  <img src={av} alt="" className="w-full h-full object-cover" />
                                </button>
                              ))}
                              <label className="w-7 h-7 rounded-full border-2 border-dashed border-muted-foreground flex items-center justify-center cursor-pointer hover:border-accent">
                                <input
                                  type="file"
                                  accept="image/*"
                                  onChange={(e) => handleCommentAvatarUpload(comment.id, e)}
                                  className="hidden"
                                />
                                <Plus className="w-3 h-3 text-muted-foreground" />
                              </label>
                            </div>
                            {comment.customAvatar && (
                              <div className="flex items-center gap-1 mt-1">
                                <img src={comment.customAvatar} alt="Custom" className="w-6 h-6 rounded-full object-cover border border-accent" />
                                <span className="text-[10px] text-accent">Custom</span>
                              </div>
                            )}
                          </div>
                          
                          <input 
                            type="text"
                            value={comment.name}
                            onChange={(e) => updateCommentName(comment.id, e.target.value)}
                            placeholder="Name"
                            className="brutal-input w-full text-xs"
                          />
                          <input 
                            type="text"
                            value={comment.text}
                            onChange={(e) => updateCommentText(comment.id, e.target.value)}
                            placeholder="Comment text..."
                            className="brutal-input w-full text-xs"
                          />
                          <div className="flex items-center gap-2">
                            <Heart className="w-3 h-3 text-muted-foreground" />
                            <input 
                              type="number"
                              value={comment.likes}
                              onChange={(e) => updateCommentLikes(comment.id, Number(e.target.value))}
                              className="brutal-input w-20 text-xs"
                            />
                          </div>
                        </div>
                      ))}
                      
                      <button 
                        onClick={addComment}
                        className="w-full brutal-btn py-2 flex items-center justify-center gap-2 text-sm"
                      >
                        <Plus className="w-4 h-4" />
                        {lang === 'vi' ? 'Thêm bình luận' : 'Add Comment'}
                      </button>
                    </div>
                  )}
                </div>
              )}
              <div className="brutal-card space-y-4 border-accent">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-accent" />
                  <h3 className="font-heading font-bold text-lg uppercase tracking-wider">
                    {lang === 'vi' ? 'AI Tạo Mockup' : 'AI Generate Mockup'}
                  </h3>
                  <span className="px-2 py-0.5 bg-accent text-accent-foreground text-xs font-bold uppercase">Beta</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {lang === 'vi' 
                    ? 'Để AI tạo mockup độc đáo với thiết kế chuyên nghiệp' 
                    : 'Let AI create a unique mockup with professional design'}
                </p>
                <button 
                  onClick={generateAIMockup}
                  disabled={generating}
                  className="w-full brutal-btn bg-accent text-accent-foreground flex items-center justify-center gap-2 py-3"
                >
                  {generating ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Generating...</>
                  ) : (
                    <><Sparkles className="w-4 h-4" /> Generate AI Mockup</>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
