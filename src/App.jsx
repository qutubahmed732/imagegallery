import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Search, Download, Loader2 } from 'lucide-react';

const fetchImages = async (query) => {
  const accessKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;
  const endpoint = query
    ? `https://api.unsplash.com/search/photos?query=${query}&per_page=20`
    : `https://api.unsplash.com/photos?per_page=20`;

  const { data } = await axios.get(endpoint, {
    headers: { Authorization: `Client-ID ${accessKey}` }
  });

  return query ? data.results : data;
};

export default function ImageGallery() {
  const [searchTerm, setSearchTerm] = useState('');
  const [query, setQuery] = useState('');

  const { data: images, isLoading, isError } = useQuery({
    queryKey: ['images', query],
    queryFn: () => fetchImages(query),
    keepPreviousData: true,
  });

  const handleDownload = async (url, id) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `unsplash-${id}.jpg`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error("Download failed", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      {/* Search Bar */}
      <div className="max-w-2xl mx-auto mb-10 relative">
        <input
          type="text"
          placeholder="Search high-res images..."
          className="w-full p-4 pl-12 rounded-xl border border-gray-200 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && setQuery(searchTerm)}
        />
        <Search className="cursor-pointer absolute left-4 top-4.5 text-gray-400" size={20} />
      </div>

      {/* Gallery Grid */}
      {isLoading ? (
        <div className="flex justify-center"><Loader2 className="animate-spin text-blue-500" /></div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {images?.map((img) => (
            <div key={img.id} className="group relative overflow-hidden rounded-2xl bg-gray-200 aspect-3/4">
              <img
                src={img.urls.regular}
                alt={img.alt_description}
                className="cursor-pointer w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Overlay with Download Button */}
              <div className="cursor-pointer absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <button
                  onClick={() => handleDownload(img.urls.full, img.id)}
                  className="cursor-pointer bg-white/90 hover:bg-white text-black p-2 rounded-lg flex items-center gap-2 text-sm font-medium transition-colors"
                >
                  <Download size={18} />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}