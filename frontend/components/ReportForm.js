'use client';

import { useState } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:3001/api/issues';

const CATEGORIES = [
  'Roads',
  'Safety',
  'Sanitation',
  'Lighting',
  'Water Supply',
  'Drainage',
  'Parks',
  'Other',
];

export default function ReportForm({ onIssueCreated }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Roads',
    ward: '',
    location: {
      address: '',
      coordinates: {
        latitude: null,
        longitude: null,
      },
    },
  });
  const [images, setImages] = useState([]);
  const [imagePreviews, setImagePreviews] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [gettingLocation, setGettingLocation] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleLocationChange = (e) => {
    setFormData({
      ...formData,
      location: {
        ...formData.location,
        address: e.target.value,
      },
    });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    
    if (files.length + images.length > 5) {
      setError('Maximum 5 images allowed');
      return;
    }

    // Validate each file
    const invalidFiles = [];
    const validFiles = [];
    
    files.forEach((file) => {
      // Check file type
      const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
      if (!allowedTypes.includes(file.type)) {
        invalidFiles.push(`${file.name}: Invalid file type. Only JPEG, PNG, GIF, and WebP allowed.`);
        return;
      }
      
      // Check file size (5MB)
      if (file.size > 5 * 1024 * 1024) {
        invalidFiles.push(`${file.name}: File too large. Maximum 5MB per image.`);
        return;
      }
      
      validFiles.push(file);
    });
    
    if (invalidFiles.length > 0) {
      setError(invalidFiles.join('\n'));
      return;
    }

    // Convert valid images to base64
    const newImages = [];
    const newPreviews = [];

    validFiles.forEach((file) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        newImages.push(reader.result);
        newPreviews.push(reader.result);
        
        if (newImages.length === validFiles.length) {
          setImages([...images, ...newImages]);
          setImagePreviews([...imagePreviews, ...newPreviews]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index));
    setImagePreviews(imagePreviews.filter((_, i) => i !== index));
  };

  const getAutoLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser');
      return;
    }

    setGettingLocation(true);
    setError('');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        
        // Reverse geocoding to get address
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
          );
          const data = await response.json();
          
          setFormData({
            ...formData,
            location: {
              address: data.display_name || `${latitude}, ${longitude}`,
              coordinates: {
                latitude,
                longitude,
              },
            },
          });
        } catch (err) {
          setFormData({
            ...formData,
            location: {
              address: `${latitude}, ${longitude}`,
              coordinates: {
                latitude,
                longitude,
              },
            },
          });
        }
        
        setGettingLocation(false);
      },
      (error) => {
        setError('Unable to retrieve your location');
        setGettingLocation(false);
      }
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.title || !formData.description || !formData.ward) {
      setError('Title, description, and ward are required');
      return;
    }

    try {
      setSubmitting(true);
      
      const payload = {
        ...formData,
        images,
      };
      
      console.log('Submitting issue with images:', images.length);
      
      const response = await axios.post(API_URL, {
        ...payload,
        createdBy: {
          userId: 'user123', // This should come from actual logged-in user
          userName: 'John Doe',
        },
      });
      console.log('Response:', response.data);
      
      // Reset form
      setFormData({
        title: '',
        description: '',
        category: 'Roads',
        ward: '',
        location: {
          address: '',
          coordinates: {
            latitude: null,
            longitude: null,
          },
        },
      });
      setImages([]);
      setImagePreviews([]);
      onIssueCreated();
    } catch (err) {
      console.error('Submission error:', err);
      setError(err.response?.data?.error || 'Failed to submit issue');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Report New Issue</h2>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Title *
          </label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Brief description of the issue"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Description *
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Provide more details about the issue"
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Category *
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Ward *
            </label>
            <input
              type="text"
              name="ward"
              value={formData.ward}
              onChange={handleChange}
              placeholder="e.g., 5"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Location Section */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Location
          </label>
          <div className="space-y-2">
            <input
              type="text"
              value={formData.location.address}
              onChange={handleLocationChange}
              placeholder="Enter location manually or use auto-detect"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="button"
              onClick={getAutoLocation}
              disabled={gettingLocation}
              className="w-full bg-purple-500 hover:bg-purple-600 text-white font-semibold py-2 px-4 rounded-lg transition disabled:bg-gray-400 flex items-center justify-center gap-2"
            >
              {gettingLocation ? (
                <>
                  <span className="animate-spin">⟳</span>
                  Getting Location...
                </>
              ) : (
                <>
                  <span>📍</span>
                  Use My Current Location
                </>
              )}
            </button>
            {formData.location.coordinates.latitude && (
              <p className="text-xs text-gray-600">
                Coordinates: {formData.location.coordinates.latitude.toFixed(6)}, {formData.location.coordinates.longitude.toFixed(6)}
              </p>
            )}
          </div>
        </div>

        {/* Image Upload Section */}
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Upload Images (Max 5, up to 5MB each)
          </label>
          <div className="text-xs text-gray-500 mb-2">
            ⚠️ Only upload relevant images of the issue. Inappropriate content will be flagged.
          </div>
          <input
            type="file"
            accept="image/jpeg,image/jpg,image/png,image/gif,image/webp"
            multiple
            onChange={handleImageUpload}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          
          {/* Image Previews */}
          {imagePreviews.length > 0 && (
            <div className="mt-4 grid grid-cols-3 gap-2">
              {imagePreviews.map((preview, index) => (
                <div key={index} className="relative">
                  <img
                    src={preview}
                    alt={`Preview ${index + 1}`}
                    className="w-full h-24 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition disabled:bg-gray-400"
        >
          {submitting ? 'Submitting...' : 'Submit Issue'}
        </button>
      </form>
    </div>
  );
}
