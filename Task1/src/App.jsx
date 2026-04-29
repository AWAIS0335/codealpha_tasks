import React, { useState, useEffect, useMemo, useRef } from 'react';
import { 
  Aperture, MagnifyingGlass, UploadSimple, X, CaretLeft, CaretRight, 
  Heart, Plus, DownloadSimple, CheckCircle, SquaresFour, Leaf, Buildings,
  PawPrint, Hamburger, Palette, Desktop, AirplaneTilt, Users, Hexagon, Planet
} from '@phosphor-icons/react';
import './index.css';

const picsumData = {
    nature: [10, 11, 12, 13, 14, 15, 16, 17, 28, 29, 35, 36, 41, 42, 43],
    architecture: [104, 122, 164, 193, 200, 238, 244, 256, 275, 276],
    animals: [237, 579, 582, 593, 659, 718, 783, 837, 1020, 1024, 1025],
    food: [292, 312, 365, 429, 431, 488, 493, 824, 889, 999],
    art: [100, 101, 102, 106, 107, 110, 111, 112, 113, 114],
    technology: [0, 1, 2, 3, 4, 8, 20, 36, 48, 60],
    travel: [103, 109, 115, 119, 120, 121, 123, 124, 125, 126],
    people: [22, 64, 65, 83, 91, 177, 201, 212, 222, 252],
    abstract: [301, 302, 304, 305, 306, 307, 308, 309, 310, 311],
    planets: [900, 901, 902, 903, 904, 905, 906, 907, 908, 909]
};

const categoriesList = [
    { id: 'all', name: 'All Photos', icon: SquaresFour },
    { id: 'nature', name: 'Nature', icon: Leaf },
    { id: 'architecture', name: 'Architecture', icon: Buildings },
    { id: 'animals', name: 'Animals', icon: PawPrint },
    { id: 'food', name: 'Food', icon: Hamburger },
    { id: 'art', name: 'Art', icon: Palette },
    { id: 'technology', name: 'Technology', icon: Desktop },
    { id: 'travel', name: 'Travel', icon: AirplaneTilt },
    { id: 'people', name: 'People', icon: Users },
    { id: 'abstract', name: 'Abstract', icon: Hexagon },
    { id: 'planets', name: 'Space', icon: Planet }
];

const authors = ['Alex Chen', 'Sarah Kim', 'Mike Ross', 'Emma Wilson', 'David Park', 'Yuki Tanaka', 'Luna Martinez', 'James Lee', 'Mario', 'Elena'];

const imagesPerCategory = 75;

export default function App() {
  const [allImages, setAllImages] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [currentLoad, setCurrentLoad] = useState(1);
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const [joinModalOpen, setJoinModalOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const itemsPerLoad = 20;

  const fileInputRef = useRef(null);

  useEffect(() => {
    let initialImages = [];
    let idCounter = 1;
    categoriesList.filter(c => c.id !== 'all').forEach(cat => {
      const baseIds = picsumData[cat.id] || picsumData['nature'];
      for (let i = 0; i < imagesPerCategory; i++) {
        const picId = baseIds[i % baseIds.length];
        const width = 600;
        const height = 400 + ((i * 47) % 300);
        let srcUrl = `https://picsum.photos/id/${picId}/${width}/${height}`;
        let fullSrcUrl = `https://picsum.photos/id/${picId}/1600/900`;

        if (cat.id === 'planets') {
          const seed = (i % 15) + 1;
          srcUrl = `https://loremflickr.com/${width}/${height}/space,planet?lock=${seed}`;
          fullSrcUrl = `https://loremflickr.com/1600/900/space,planet?lock=${seed}`;
        }

        initialImages.push({
          id: idCounter++,
          category: cat.id,
          src: srcUrl,
          fullSrc: fullSrcUrl,
          author: authors[i % authors.length]
        });
      }
    });
    initialImages.sort(() => Math.random() - 0.5);
    setAllImages(initialImages);

    const handleScroll = () => setIsScrolled(window.scrollY > 150);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const filteredImages = useMemo(() => {
    let filtered = allImages;
    if (category !== 'all') {
      filtered = filtered.filter(img => img.category === category);
    }
    if (searchQuery) {
      filtered = filtered.filter(img => 
        img.category.toLowerCase().includes(searchQuery.toLowerCase()) || 
        img.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    return filtered;
  }, [allImages, category, searchQuery]);

  const visibleImages = filteredImages.slice(0, currentLoad * itemsPerLoad);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newImage = {
          id: Date.now(),
          category: 'all',
          src: event.target.result,
          fullSrc: event.target.result,
          author: 'You (Uploaded)'
        };
        setAllImages(prev => [newImage, ...prev]);
        setCategory('all');
        setSearchQuery('');
        showToast('Image uploaded successfully!');
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (lightboxIndex === -1) return;
      if (e.key === 'Escape') setLightboxIndex(-1);
      if (e.key === 'ArrowRight') setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
      if (e.key === 'ArrowLeft') setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length);
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredImages.length]);

  return (
    <>
      <nav className="navbar">
        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.location.reload(); }}>
          <Aperture weight="fill" /> PixelVault
        </a>
        <div className="search-container">
          <MagnifyingGlass />
          <input 
            type="text" 
            placeholder="Search for high-resolution images..." 
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentLoad(1); setCategory('all'); }}
          />
        </div>
        <div className="nav-actions">
          <input type="file" ref={fileInputRef} accept="image/*" style={{ display: 'none' }} onChange={handleFileUpload} />
          <button className="btn btn-ghost" onClick={() => fileInputRef.current.click()}>
            <UploadSimple /> Upload
          </button>
          <button className="btn btn-primary" onClick={() => setJoinModalOpen(true)}>Join Free</button>
        </div>
      </nav>

      <section className="hero">
        <h1>The internet's source for visuals.</h1>
        <p>Powered by creators everywhere. Beautiful, free images gifted by the world's most generous community of photographers.</p>
      </section>

      <div className={`categories-wrapper ${isScrolled ? 'scrolled' : ''}`}>
        <div className="categories">
          {categoriesList.map(cat => {
            const IconComponent = cat.icon;
            return (
              <button 
                key={cat.id} 
                className={`cat-pill ${category === cat.id && !searchQuery ? 'active' : ''}`}
                onClick={() => { setCategory(cat.id); setSearchQuery(''); setCurrentLoad(1); window.scrollTo({ top: 400, behavior: 'smooth' }); }}
              >
                <IconComponent /> {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="gallery-container">
        <div className="gallery-header">
          <h2 className="gallery-title">
            {searchQuery ? 'Search Results' : categoriesList.find(c => c.id === category)?.name || 'All Photos'}
            <span>{filteredImages.length} images</span>
          </h2>
        </div>
        
        <div className="masonry">
          {visibleImages.map((img, idx) => (
            <div 
              key={img.id} 
              className="masonry-item" 
              style={{ animationDelay: `${(idx % 10) * 0.05}s` }}
              onClick={() => setLightboxIndex(idx)}
            >
              <img src={img.src} alt={`${img.category} photo`} loading="lazy" />
              <div className="overlay">
                <div className="overlay-top">
                  <button className="icon-btn" onClick={(e) => { e.stopPropagation(); e.currentTarget.style.color='#ef4444'; e.currentTarget.style.borderColor='#ef4444'; showToast('Added to favorites'); }}><Heart weight="fill" /></button>
                  <button className="icon-btn" onClick={(e) => { e.stopPropagation(); showToast('Added to collection'); }}><Plus /></button>
                </div>
                <div className="overlay-bottom">
                  <div className="author">
                    <div className="avatar">{img.author.charAt(0)}</div>
                    <span className="author-name">{img.author}</span>
                  </div>
                  <button className="icon-btn" onClick={(e) => { e.stopPropagation(); window.open(img.fullSrc, '_blank'); }}><DownloadSimple /></button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {currentLoad * itemsPerLoad < filteredImages.length && (
          <div className="load-more" style={{ marginTop: '40px', textAlign: 'center' }}>
            <button className="btn btn-primary" onClick={() => setCurrentLoad(c => c + 1)}>Load More</button>
          </div>
        )}
      </div>

      <div className={`lightbox ${lightboxIndex !== -1 ? 'active' : ''}`}>
        <div className="lightbox-close" onClick={() => setLightboxIndex(-1)}><X /></div>
        <div className="lightbox-content">
          <div className="lightbox-nav lightbox-prev" onClick={() => setLightboxIndex((lightboxIndex - 1 + filteredImages.length) % filteredImages.length)}><CaretLeft /></div>
          <img src={lightboxIndex !== -1 ? filteredImages[lightboxIndex]?.fullSrc : ''} alt="" />
          <div className="lightbox-nav lightbox-next" onClick={() => setLightboxIndex((lightboxIndex + 1) % filteredImages.length)}><CaretRight /></div>
        </div>
      </div>

      <div className={`modal-overlay ${joinModalOpen ? 'active' : ''}`}>
        <div className="modal">
          <X className="modal-close" onClick={() => setJoinModalOpen(false)} />
          <h2>Join PixelVault</h2>
          <div className="input-group">
            <label>Email address</label>
            <input type="email" placeholder="name@example.com" />
          </div>
          <div className="input-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button className="btn btn-primary btn-full" onClick={() => { setJoinModalOpen(false); showToast('Account created successfully!'); }}>
            Create Account
          </button>
        </div>
      </div>

      <div className={`toast ${toastMsg ? 'active' : ''}`}>
        <CheckCircle weight="fill" style={{ fontSize: '18px' }} />
        <span>{toastMsg}</span>
      </div>
    </>
  );
}
